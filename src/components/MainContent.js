"use client";
import io from "socket.io-client";
import { useEffect, useState, useRef } from "react";

const MainContent = ({ setCanSettingsChnge }) => {
  const [buyLogs, setBuyLogs] = useState([]);
  const [sellLogs, setSellLogs] = useState([]);
  const buyLogsRef = useRef(null);
  const sellLogsRef = useRef(null);
  const [isBuyBotRunning, setIsBuyBotRunning] = useState(false);
  const [isSellBotRunning, setIsSellBotRunning] = useState(false);
  const socketRef = useRef(null);
  const [isAllowed, setIsAllowed] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState('disconnected');

  const socketInitializer = async () => {
    socketRef.current = io("http://localhost:3001", { 
      transports: ["polling"] 
    });

    socketRef.current.on("connect", () => {
      console.log("Connected to WebSocket server");
      setConnectionStatus('connected');
    });

    socketRef.current.on("disconnect", () => {
      console.log("Disconnected from WebSocket server");
      setConnectionStatus('disconnected');
    });

    socketRef.current.on("log", (logMessage) => {
      console.log("Received buy log:", logMessage);
      setBuyLogs((prevLogs) => [...prevLogs, {
        message: logMessage,
        timestamp: new Date().toLocaleTimeString(),
        type: 'info'
      }]);
    });

    socketRef.current.on("allow", (message) => {
      console.log("Received allow message:", message);
      setIsAllowed(true);
    });

    socketRef.current.on("not", (message) => {
      console.log("Received not allow message:", message);
      setIsAllowed(false);
    });

    socketRef.current.on("selllog", (logMessage) => {
      console.log("Received sell log:", logMessage);
      setSellLogs((prevLogs) => [...prevLogs, {
        message: logMessage,
        timestamp: new Date().toLocaleTimeString(),
        type: 'info'
      }]);
    });

    socketRef.current.on("check", (data) => {
      console.log("check config:", data);
    });
  };

  useEffect(() => {
    socketInitializer();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  useEffect(() => {
    if (buyLogsRef.current) {
      buyLogsRef.current.scrollTop = buyLogsRef.current.scrollHeight;
    }
  }, [buyLogs]);

  useEffect(() => {
    if (sellLogsRef.current) {
      sellLogsRef.current.scrollTop = sellLogsRef.current.scrollHeight;
    }
  }, [sellLogs]);

  const handleStartStop = (action) => {
    if (!socketRef.current) {
      console.error("Socket not initialized");
      return;
    }

    if (action === "buystart" || action === "sellstart") {
      setCanSettingsChnge && setCanSettingsChnge(false);
    } else if (action === "buystop" || action === "sellstop") {
      setCanSettingsChnge && setCanSettingsChnge(true);
    }

    if (action === "buystart") {
      setIsBuyBotRunning(true);
      socketRef.current.emit("buystart", "Start buying");
    } else if (action === "buystop") {
      setIsBuyBotRunning(false);
      socketRef.current.emit("buystop", "Stop buying");
    } else if (action === "sellstart") {
      setIsSellBotRunning(true);
      socketRef.current.emit("sellstart", "Start selling");
    } else if (action === "sellstop") {
      setIsSellBotRunning(false);
      socketRef.current.emit("sellstop", "Stop selling");
    }
  };

  const LogEntry = ({ log, index }) => (
    <div key={index} className="flex items-start space-x-3 p-3 hover:bg-slate-700/20 rounded-lg transition-colors duration-150">
      <div className="flex-shrink-0 w-2 h-2 rounded-full bg-cyan-400 mt-2"></div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">{log.timestamp}</span>
          <span className={`text-xs px-2 py-1 rounded-full ${
            log.type === 'error' ? 'bg-red-500/20 text-red-300' :
            log.type === 'success' ? 'bg-green-500/20 text-green-300' :
            'bg-blue-500/20 text-blue-300'
          }`}>
            {log.type}
          </span>
        </div>
        <p className="text-sm text-slate-200 mt-1 break-words">{log.message}</p>
      </div>
    </div>
  );

  const BotControlPanel = ({ title, isRunning, onStart, onStop, logs, logsRef, onClearLogs, type }) => (
    <div className="bg-slate-800/30 backdrop-blur-xl rounded-xl border border-slate-700/50 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${isRunning ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`}></div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            {isRunning && (
              <div className="flex space-x-1">
                <div className="w-1 h-4 bg-cyan-400 rounded-full animate-pulse"></div>
                <div className="w-1 h-4 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-1 h-4 bg-cyan-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
            )}
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={onStart}
              disabled={!isAllowed || isRunning}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white text-sm font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start
            </button>
            <button
              onClick={onStop}
              disabled={!isAllowed || !isRunning}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 text-white text-sm font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Stop
            </button>
          </div>
        </div>
      </div>

      {/* Logs Container */}
      <div className="h-80">
        <div
          ref={logsRef}
          className="h-full overflow-y-auto p-4 space-y-2"
        >
          {logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400">
              <svg className="w-12 h-12 mb-4 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-sm">No {type} logs available</p>
              <p className="text-xs mt-1">Start the bot to see activity</p>
            </div>
          ) : (
            logs.map((log, index) => <LogEntry key={index} log={log} index={index} />)
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50 bg-slate-800/20">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">
            {logs.length} {logs.length === 1 ? 'entry' : 'entries'}
          </span>
          <button
            onClick={onClearLogs}
            className="text-xs text-slate-400 hover:text-white transition-colors duration-200"
          >
            Clear Logs
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="h-full flex flex-col p-6 space-y-6">
      {/* Status Bar */}
      <div className="flex items-center justify-between p-4 bg-slate-800/30 backdrop-blur-xl rounded-xl border border-slate-700/50">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              connectionStatus === 'connected' ? 'bg-green-400' : 'bg-red-400'
            } animate-pulse`}></div>
            <span className="text-sm text-slate-300 capitalize">{connectionStatus}</span>
          </div>
          
          <div className="h-4 w-px bg-slate-600"></div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-300">Configuration:</span>
            <span className={`text-sm px-2 py-1 rounded-full ${
              isAllowed ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'
            }`}>
              {isAllowed ? 'Valid' : 'Invalid'}
            </span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-slate-400">
          <span>Buy Bot: {isBuyBotRunning ? '🟢 Running' : '🔴 Stopped'}</span>
          <span>Sell Bot: {isSellBotRunning ? '🟢 Running' : '🔴 Stopped'}</span>
        </div>
      </div>

      {/* Bot Control Panels */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-0">
        {/* Buy Bot */}
        <BotControlPanel
          title="Buy Bot"
          isRunning={isBuyBotRunning}
          onStart={() => handleStartStop("buystart")}
          onStop={() => handleStartStop("buystop")}
          logs={buyLogs}
          logsRef={buyLogsRef}
          onClearLogs={() => setBuyLogs([])}
          type="buy"
        />

        {/* Sell Bot */}
        <BotControlPanel
          title="Sell Bot"
          isRunning={isSellBotRunning}
          onStart={() => handleStartStop("sellstart")}
          onStop={() => handleStartStop("sellstop")}
          logs={sellLogs}
          logsRef={sellLogsRef}
          onClearLogs={() => setSellLogs([])}
          type="sell"
        />
      </div>
    </div>
  );
};

export default MainContent;