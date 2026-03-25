"use client";
import React, { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";

const InputField = React.memo(React.forwardRef(({ label, value, onChange, onFocus, type = "text", placeholder, disabled = false, min, max, step, canSettingsChnge }, ref) => {
  const isNumeric = type === 'number';
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">{label}</label>
      <input
        ref={ref}
        type={isNumeric ? 'text' : type}
        inputMode={isNumeric ? 'decimal' : undefined}
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onMouseDown={(e) => e.stopPropagation()}
        placeholder={placeholder}
        disabled={disabled || !canSettingsChnge}
        min={min}
        max={max}
        step={step}
        className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
      />
    </div>
  );
}));

const CheckboxField = React.memo(({ label, checked, onChange, disabled = false, canSettingsChnge }) => (
  <div className="flex items-center space-x-3">
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      onMouseDown={(e) => e.stopPropagation()}
      disabled={disabled || !canSettingsChnge}
      className="w-4 h-4 text-cyan-500 bg-slate-700 border-slate-600 rounded focus:ring-cyan-500 focus:ring-2 disabled:opacity-50"
    />
    <label className="text-sm text-slate-300">{label}</label>
  </div>
));

const SectionHeader = React.memo(({ title, isExpanded, onToggle, icon, summary }) => (
  <button
    onClick={onToggle}
    className="w-full flex items-center justify-between p-4 bg-slate-800/40 hover:bg-slate-700/50 rounded-xl transition-all duration-200 group border border-slate-700/40"
  >
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center text-cyan-300">
        <span className="text-base">{icon}</span>
      </div>
      <div className="flex flex-col items-start text-left">
        <span className="font-semibold text-white tracking-wide">{title}</span>
        {summary && <span className="text-xs text-slate-400">{summary}</span>}
      </div>
    </div>
    <svg
      className={`w-5 h-5 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </button>
));

const Sidebar = ({ canSettingsChnge = true }) => {
  const socketRef = useRef(null);
  const [isBotRunning, setIsBotRunning] = useState(false);
  const [formValues, setFormValues] = useState({
    privateKey: "",
    buyAmount: "0.001",
    buySlippage: "200",
    autoSellTokens: true,
    priceCheckInterval: "5000",
    // risk management
    riskProfile: "balanced", // conservative | balanced | aggressive | custom
    takeProfit: "20",
    stopLoss: "10",
    // selling slippage
    sellSlippageMode: "auto", // auto | custom
    sellSlippage: "200",
    filters: {
      single_holder_ownership: "30",
      ignore_pump_fun: false,
    },
    notAllowed: {
      freezeAuthority: true,
      copycatToken: true,
      largeLpUnlocked: false,
      lowLpProviders: false,
    },
  });

  const [expandedSections, setExpandedSections] = useState({
    wallet: true,
    trading: true,
    filters: false,
    advanced: false,
  });

  useEffect(() => {
    socketRef.current = io("http://localhost:3001", { 
      transports: ["polling"] 
    });

    socketRef.current.on("connect", () => {
      console.log("Connected to WebSocket server");
    });

    socketRef.current.on("check", (data) => {
      console.log("Received configuration:", data);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const handleInputChange = React.useCallback((field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormValues(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormValues(prev => ({
        ...prev,
        [field]: value
      }));
    }
  }, []);

  const handleSubmit = () => {
    if (!socketRef.current) return;

    const toNumber = (raw) => {
      if (typeof raw === 'number') return raw;
      if (typeof raw === 'string') {
        const trimmed = raw.trim();
        if (trimmed === '') return null;
        const n = Number(trimmed);
        return Number.isFinite(n) ? n : null;
      }
      return null;
    };

    const clamp = (value, min, max) => {
      const v = Number.isFinite(value) ? value : min;
      if (min !== undefined && v < min) return min;
      if (max !== undefined && v > max) return max;
      return v;
    };

    // derive risk profile values if not custom
    const presets = {
      conservative: { takeProfit: 10, stopLoss: 5 },
      balanced: { takeProfit: 20, stopLoss: 10 },
      aggressive: { takeProfit: 40, stopLoss: 20 },
    };

    const profile = String(formValues.riskProfile || '').toLowerCase();

    const sanitized = {
      privateKey: String(formValues.privateKey || ''),
      buyAmount: clamp(toNumber(formValues.buyAmount) ?? 0.001, 0.000001, 1000000),
      // slippage is in bps (1% = 100 bps)
      buySlippage: clamp(toNumber(formValues.buySlippage) ?? 200, 1, 5000),
      autoSellTokens: !!formValues.autoSellTokens,
      priceCheckInterval: Math.max(1000, Math.round(toNumber(formValues.priceCheckInterval) ?? 5000)),
      takeProfit: profile === 'custom'
        ? clamp(toNumber(formValues.takeProfit) ?? 20, 0.01, 100000)
        : presets[profile]?.takeProfit ?? presets.balanced.takeProfit,
      stopLoss: profile === 'custom'
        ? clamp(toNumber(formValues.stopLoss) ?? 10, 0.01, 100000)
        : presets[profile]?.stopLoss ?? presets.balanced.stopLoss,
      sellSlippage: String(formValues.sellSlippageMode || 'auto').toLowerCase() === 'custom'
        ? clamp(toNumber(formValues.sellSlippage) ?? 200, 1, 5000)
        : undefined, // derived below when auto
      sellSlippageMode: String(formValues.sellSlippageMode || 'auto').toLowerCase(),
      riskProfile: profile,
      filters: {
        single_holder_ownership: clamp(toNumber(formValues?.filters?.single_holder_ownership) ?? 30, 1, 100),
        ignore_pump_fun: !!formValues?.filters?.ignore_pump_fun,
      },
      notAllowed: {
        freezeAuthority: !!formValues?.notAllowed?.freezeAuthority,
        copycatToken: !!formValues?.notAllowed?.copycatToken,
        largeLpUnlocked: !!formValues?.notAllowed?.largeLpUnlocked,
        lowLpProviders: !!formValues?.notAllowed?.lowLpProviders,
      },
    };

    // derive sell slippage when auto (match buy slippage by default)
    if (sanitized.sellSlippageMode === 'auto') {
      sanitized.sellSlippage = sanitized.buySlippage;
    }

    socketRef.current.emit("configure", sanitized);
    console.log("Sent configuration:", sanitized);
  };

  const handleReset = () => {
    if (!socketRef.current) return;
    
    socketRef.current.emit("resetconfig", "reset");
    console.log("Reset configuration");
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Keep takeProfit/stopLoss synced with risk profile when not custom
  useEffect(() => {
    const profile = String(formValues.riskProfile || '').toLowerCase();
    if (profile === 'custom') return;
    const presets = {
      conservative: { takeProfit: '10', stopLoss: '5' },
      balanced: { takeProfit: '20', stopLoss: '10' },
      aggressive: { takeProfit: '40', stopLoss: '20' },
    };
    const selected = presets[profile] || presets.balanced;
    setFormValues(prev => ({
      ...prev,
      takeProfit: selected.takeProfit,
      stopLoss: selected.stopLoss,
    }));
  }, [formValues.riskProfile]);


  return (
    <div className="h-full flex flex-col bg-slate-800/30 backdrop-blur-xl">
      {/* Header */}
      <div className="p-4 md:p-6 border-b border-slate-700/50">
        <h2 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2">Trading Configuration</h2>
        <p className="text-xs md:text-sm text-slate-400">Configure your sniper bot settings</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
        
        {/* Wallet Configuration */}
        <div className="space-y-4">
          <SectionHeader
            title="Wallet Settings"
            isExpanded={expandedSections.wallet}
            onToggle={() => toggleSection('wallet')}
            icon="🔐"
          />
          
          {expandedSections.wallet && (
            <div className="space-y-4 p-4 bg-slate-900/30 rounded-xl border border-slate-700/40">
              <InputField
                label="Private Key"
                value={formValues.privateKey}
                onChange={(value) => handleInputChange('privateKey', value)}
                type="password"
                placeholder="Enter your wallet private key"
              />
            </div>
          )}
        </div>

        {/* Trading Configuration */}
        <div className="space-y-4">
          <SectionHeader
            title="Trading Settings"
            isExpanded={expandedSections.trading}
            onToggle={() => toggleSection('trading')}
            icon="💰"
            summary={`Buy ${formValues.buyAmount || '-'} SOL • Buy Slippage ${formValues.buySlippage || '-'} bps`}
          />
          
          {expandedSections.trading && (
            <div className="space-y-4 p-4 bg-slate-900/30 rounded-xl border border-slate-700/40">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <InputField
                  label="Buy Amount (SOL)"
                  value={formValues.buyAmount}
                  onChange={(value) => handleInputChange('buyAmount', value)}
                  type="number"
                  step="0.001"
                  min="0.001"
                  placeholder="0.001"
                  canSettingsChnge={canSettingsChnge}
                />
                <InputField
                  label="Buy Slippage (bps)"
                  value={formValues.buySlippage}
                  onChange={(value) => handleInputChange('buySlippage', value)}
                  type="number"
                  min="1"
                  max="5000"
                  placeholder="200"
                  canSettingsChnge={canSettingsChnge}
                />

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Sell Slippage Mode</label>
                  <select
                    value={formValues.sellSlippageMode}
                    onChange={(e) => handleInputChange('sellSlippageMode', e.target.value)}
                    disabled={!canSettingsChnge}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <option className="bg-slate-800" value="auto">Auto (match buy slippage)</option>
                    <option className="bg-slate-800" value="custom">Custom</option>
                  </select>
                </div>

                {String(formValues.sellSlippageMode).toLowerCase() === 'custom' ? (
                  <InputField
                    label="Sell Slippage (bps)"
                    value={formValues.sellSlippage}
                    onChange={(value) => handleInputChange('sellSlippage', value)}
                    type="number"
                    min="1"
                    max="5000"
                    placeholder="200"
                    canSettingsChnge={canSettingsChnge}
                  />
                ) : (
                  <InputField
                    label="Sell Slippage (auto)"
                    value={formValues.buySlippage}
                    onChange={() => {}}
                    type="text"
                    placeholder="Auto"
                    disabled
                    canSettingsChnge={canSettingsChnge}
                  />
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Risk Profile</label>
                  <select
                    value={formValues.riskProfile}
                    onChange={(e) => handleInputChange('riskProfile', e.target.value)}
                    disabled={!canSettingsChnge}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  >
                    <option className="bg-slate-800" value="conservative">Conservative (TP 10%, SL 5%)</option>
                    <option className="bg-slate-800" value="balanced">Balanced (TP 20%, SL 10%)</option>
                    <option className="bg-slate-800" value="aggressive">Aggressive (TP 40%, SL 20%)</option>
                    <option className="bg-slate-800" value="custom">Custom</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <CheckboxField
                    label="Auto Sell Tokens"
                    checked={formValues.autoSellTokens}
                    onChange={(value) => handleInputChange('autoSellTokens', value)}
                    canSettingsChnge={canSettingsChnge}
                  />
                </div>

                {String(formValues.riskProfile).toLowerCase() === 'custom' && (
                  <>
                    <InputField
                      label="Take Profit (%)"
                      value={formValues.takeProfit}
                      onChange={(value) => handleInputChange('takeProfit', value)}
                      type="number"
                      min="0.01"
                      placeholder="20"
                      canSettingsChnge={canSettingsChnge}
                    />
                    
                    <InputField
                      label="Stop Loss (%)"
                      value={formValues.stopLoss}
                      onChange={(value) => handleInputChange('stopLoss', value)}
                      type="number"
                      min="0.01"
                      placeholder="10"
                      canSettingsChnge={canSettingsChnge}
                    />
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="space-y-4">
          <SectionHeader
            title="Security Filters"
            isExpanded={expandedSections.filters}
            onToggle={() => toggleSection('filters')}
            icon="🛡️"
          />
          
          {expandedSections.filters && (
            <div className="space-y-4 p-4 bg-slate-900/30 rounded-xl border border-slate-700/40">
              <InputField
                label="Max Single Holder Ownership (%)"
                value={formValues.filters.single_holder_ownership}
                onChange={(value) => handleInputChange('filters.single_holder_ownership', value)}
                type="number"
                min="1"
                max="100"
                placeholder="30"
                canSettingsChnge={canSettingsChnge}
              />
              
              <CheckboxField
                label="Ignore Pump.fun Tokens"
                checked={formValues.filters.ignore_pump_fun}
                onChange={(value) => handleInputChange('filters.ignore_pump_fun', value)}
                canSettingsChnge={canSettingsChnge}
              />
              
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-slate-300">Block Tokens With:</h4>
                <CheckboxField
                  label="Freeze Authority"
                  checked={formValues.notAllowed.freezeAuthority}
                  onChange={(value) => handleInputChange('notAllowed.freezeAuthority', value)}
                  canSettingsChnge={canSettingsChnge}
                />
                <CheckboxField
                  label="Copycat Token"
                  checked={formValues.notAllowed.copycatToken}
                  onChange={(value) => handleInputChange('notAllowed.copycatToken', value)}
                  canSettingsChnge={canSettingsChnge}
                />
                <CheckboxField
                  label="Large LP Unlocked"
                  checked={formValues.notAllowed.largeLpUnlocked}
                  onChange={(value) => handleInputChange('notAllowed.largeLpUnlocked', value)}
                  canSettingsChnge={canSettingsChnge}
                />
                <CheckboxField
                  label="Low LP Providers"
                  checked={formValues.notAllowed.lowLpProviders}
                  onChange={(value) => handleInputChange('notAllowed.lowLpProviders', value)}
                  canSettingsChnge={canSettingsChnge}
                />
              </div>
            </div>
          )}
        </div>

        {/* Advanced Settings */}
        <div className="space-y-4">
          <SectionHeader
            title="Advanced Settings"
            isExpanded={expandedSections.advanced}
            onToggle={() => toggleSection('advanced')}
            icon="⚙️"
          />
          
          {expandedSections.advanced && (
            <div className="space-y-4 p-4 bg-slate-900/30 rounded-xl border border-slate-700/40">
              <InputField
                label="Price Check Interval (ms)"
                value={formValues.priceCheckInterval}
                onChange={(value) => handleInputChange('priceCheckInterval', value)}
                type="number"
                min="1000"
                placeholder="5000"
                canSettingsChnge={canSettingsChnge}
              />
            </div>
          )}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-slate-700/50 space-y-3">
        <button
          onClick={handleSubmit}
          disabled={!canSettingsChnge}
          className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 disabled:from-gray-600 disabled:to-gray-600 text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isBotRunning ? "Update Settings" : "Save Configuration"}
        </button>
        
        <button
          onClick={handleReset}
          disabled={!canSettingsChnge}
          className="w-full px-4 py-3 bg-slate-700 hover:bg-slate-600 disabled:bg-gray-700 text-white font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
};

export default Sidebar;