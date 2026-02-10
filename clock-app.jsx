import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Clock, Timer, Stopwatch, Settings, Minimize2, Maximize2, X } from 'lucide-react';

// Main Clock App Component
const ClockApp = () => {
  // Theme and customization state
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('clockTheme');
    return saved ? JSON.parse(saved) : true;
  });

  const [colors, setColors] = useState(() => {
    const saved = localStorage.getItem('clockColors');
    return saved ? JSON.parse(saved) : {
      clockText: { r: 255, g: 255, b: 255 },
      background: { r: 17, g: 24, b: 39 },
      accent: { r: 59, g: 130, b: 246 }
    };
  });

  // Widget mode state
  const [isWidgetMode, setIsWidgetMode] = useState(false);
  const [widgetSize, setWidgetSize] = useState(() => {
    const saved = localStorage.getItem('widgetSize');
    return saved ? JSON.parse(saved) : { width: 400, height: 300 };
  });
  const [widgetPosition, setWidgetPosition] = useState(() => {
    const saved = localStorage.getItem('widgetPosition');
    return saved ? JSON.parse(saved) : { x: 100, y: 100 };
  });

  // Active view state
  const [activeView, setActiveView] = useState('clock');
  const [showSettings, setShowSettings] = useState(false);

  // Clock state
  const [currentTime, setCurrentTime] = useState(new Date());

  // Timer state
  const [timerTime, setTimerTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [timerRemaining, setTimerRemaining] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const timerIntervalRef = useRef(null);

  // Stopwatch state
  const [stopwatchTime, setStopwatchTime] = useState(0);
  const [stopwatchRunning, setStopwatchRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const stopwatchIntervalRef = useRef(null);

  // Dragging and resizing refs
  const widgetRef = useRef(null);
  const isDraggingRef = useRef(false);
  const isResizingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const resizeStartRef = useRef({ width: 0, height: 0, mouseX: 0, mouseY: 0 });

  // Update clock every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Save preferences to localStorage
  useEffect(() => {
    localStorage.setItem('clockTheme', JSON.stringify(isDark));
    localStorage.setItem('clockColors', JSON.stringify(colors));
    localStorage.setItem('widgetSize', JSON.stringify(widgetSize));
    localStorage.setItem('widgetPosition', JSON.stringify(widgetPosition));
  }, [isDark, colors, widgetSize, widgetPosition]);

  // Timer logic
  useEffect(() => {
    if (timerRunning && timerRemaining > 0) {
      timerIntervalRef.current = setInterval(() => {
        setTimerRemaining(prev => {
          if (prev <= 1) {
            setTimerRunning(false);
            playNotificationSound();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerIntervalRef.current);
    }
    return () => clearInterval(timerIntervalRef.current);
  }, [timerRunning, timerRemaining]);

  // Stopwatch logic
  useEffect(() => {
    if (stopwatchRunning) {
      stopwatchIntervalRef.current = setInterval(() => {
        setStopwatchTime(prev => prev + 10);
      }, 10);
    } else {
      clearInterval(stopwatchIntervalRef.current);
    }
    return () => clearInterval(stopwatchIntervalRef.current);
  }, [stopwatchRunning]);

  // Timer functions
  const startTimer = () => {
    const total = timerTime.hours * 3600 + timerTime.minutes * 60 + timerTime.seconds;
    if (total > 0) {
      setTimerRemaining(total);
      setTimerRunning(true);
    }
  };

  const pauseTimer = () => setTimerRunning(false);
  const resumeTimer = () => setTimerRunning(true);
  const resetTimer = () => {
    setTimerRunning(false);
    setTimerRemaining(0);
  };

  // Stopwatch functions
  const startStopwatch = () => setStopwatchRunning(true);
  const pauseStopwatch = () => setStopwatchRunning(false);
  const resetStopwatch = () => {
    setStopwatchRunning(false);
    setStopwatchTime(0);
    setLaps([]);
  };
  const addLap = () => {
    setLaps(prev => [...prev, stopwatchTime]);
  };

  // Format time helper
  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    return { hours, minutes, seconds, milliseconds };
  };

  // Notification sound (simple beep using Web Audio API)
  const playNotificationSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  // RGB to CSS string
  const rgbToString = (rgb) => `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

  // Widget dragging
  const handleMouseDown = (e) => {
    if (e.target.closest('.resize-handle') || e.target.closest('.widget-content')) return;
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: e.clientX - widgetPosition.x,
      y: e.clientY - widgetPosition.y
    };
  };

  const handleMouseMove = useCallback((e) => {
    if (isDraggingRef.current) {
      setWidgetPosition({
        x: e.clientX - dragStartRef.current.x,
        y: e.clientY - dragStartRef.current.y
      });
    }
    if (isResizingRef.current) {
      const deltaX = e.clientX - resizeStartRef.current.mouseX;
      const deltaY = e.clientY - resizeStartRef.current.mouseY;
      setWidgetSize({
        width: Math.max(300, resizeStartRef.current.width + deltaX),
        height: Math.max(200, resizeStartRef.current.height + deltaY)
      });
    }
  }, []);

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
    isResizingRef.current = false;
  }, []);

  // Resize handle
  const handleResizeMouseDown = (e) => {
    e.stopPropagation();
    isResizingRef.current = true;
    resizeStartRef.current = {
      width: widgetSize.width,
      height: widgetSize.height,
      mouseX: e.clientX,
      mouseY: e.clientY
    };
  };

  useEffect(() => {
    if (isWidgetMode) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isWidgetMode, handleMouseMove, handleMouseUp]);

  // Color picker component
  const ColorPicker = ({ label, color, onChange }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <div className="space-y-2">
        {['r', 'g', 'b'].map((channel) => (
          <div key={channel} className="flex items-center gap-2">
            <span className="w-4 text-xs uppercase">{channel}</span>
            <input
              type="range"
              min="0"
              max="255"
              value={color[channel]}
              onChange={(e) => onChange({ ...color, [channel]: parseInt(e.target.value) })}
              className="flex-1"
              aria-label={`${label} ${channel} channel`}
            />
            <input
              type="number"
              min="0"
              max="255"
              value={color[channel]}
              onChange={(e) => onChange({ ...color, [channel]: parseInt(e.target.value) || 0 })}
              className="w-16 px-2 py-1 text-sm border rounded"
              aria-label={`${label} ${channel} value`}
            />
          </div>
        ))}
        <div
          className="h-8 rounded border"
          style={{ backgroundColor: rgbToString(color) }}
          aria-label={`${label} preview`}
        />
      </div>
    </div>
  );

  // Main content renderer
  const renderContent = () => {
    if (showSettings) {
      return (
        <div className="p-6 space-y-6 widget-content overflow-y-auto max-h-full">
          <h2 className="text-2xl font-bold mb-4">Settings</h2>
          
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isDark}
                  onChange={(e) => setIsDark(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>Dark Mode</span>
              </label>
            </div>

            <ColorPicker
              label="Clock Text Color"
              color={colors.clockText}
              onChange={(newColor) => setColors({ ...colors, clockText: newColor })}
            />

            <ColorPicker
              label="Background Color"
              color={colors.background}
              onChange={(newColor) => setColors({ ...colors, background: newColor })}
            />

            <ColorPicker
              label="Accent Color"
              color={colors.accent}
              onChange={(newColor) => setColors({ ...colors, accent: newColor })}
            />

            <button
              onClick={() => {
                setColors({
                  clockText: { r: 255, g: 255, b: 255 },
                  background: { r: 17, g: 24, b: 39 },
                  accent: { r: 59, g: 130, b: 246 }
                });
                setIsDark(true);
              }}
              className="px-4 py-2 rounded font-medium"
              style={{ backgroundColor: rgbToString(colors.accent), color: 'white' }}
            >
              Reset to Defaults
            </button>
          </div>
        </div>
      );
    }

    switch (activeView) {
      case 'clock':
        return (
          <div className="flex-1 flex items-center justify-center widget-content">
            <div className="text-center space-y-4">
              <div
                className="font-bold tabular-nums tracking-wider"
                style={{
                  color: rgbToString(colors.clockText),
                  fontSize: isWidgetMode ? '3rem' : '6rem'
                }}
                aria-live="polite"
                aria-atomic="true"
              >
                {currentTime.toLocaleTimeString('en-US', { hour12: false })}
              </div>
              <div
                className="text-xl opacity-80"
                style={{ color: rgbToString(colors.clockText) }}
              >
                {currentTime.toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>
        );

      case 'timer':
        return (
          <div className="flex-1 flex flex-col items-center justify-center widget-content p-6">
            <div className="w-full max-w-md space-y-6">
              {timerRemaining === 0 && !timerRunning ? (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-center">Set Timer</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm mb-1">Hours</label>
                      <input
                        type="number"
                        min="0"
                        max="23"
                        value={timerTime.hours}
                        onChange={(e) => setTimerTime({ ...timerTime, hours: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border rounded text-center"
                        aria-label="Timer hours"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">Minutes</label>
                      <input
                        type="number"
                        min="0"
                        max="59"
                        value={timerTime.minutes}
                        onChange={(e) => setTimerTime({ ...timerTime, minutes: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border rounded text-center"
                        aria-label="Timer minutes"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">Seconds</label>
                      <input
                        type="number"
                        min="0"
                        max="59"
                        value={timerTime.seconds}
                        onChange={(e) => setTimerTime({ ...timerTime, seconds: parseInt(e.target.value) || 0 })}
                        className="w-full px-3 py-2 border rounded text-center"
                        aria-label="Timer seconds"
                      />
                    </div>
                  </div>
                  <button
                    onClick={startTimer}
                    className="w-full py-3 rounded-lg font-semibold text-white transition-transform hover:scale-105"
                    style={{ backgroundColor: rgbToString(colors.accent) }}
                  >
                    Start Timer
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div
                    className="text-6xl font-bold text-center tabular-nums"
                    style={{ color: rgbToString(colors.clockText) }}
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {String(Math.floor(timerRemaining / 3600)).padStart(2, '0')}:
                    {String(Math.floor((timerRemaining % 3600) / 60)).padStart(2, '0')}:
                    {String(timerRemaining % 60).padStart(2, '0')}
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={timerRunning ? pauseTimer : resumeTimer}
                      className="flex-1 py-3 rounded-lg font-semibold text-white transition-transform hover:scale-105"
                      style={{ backgroundColor: rgbToString(colors.accent) }}
                    >
                      {timerRunning ? 'Pause' : 'Resume'}
                    </button>
                    <button
                      onClick={resetTimer}
                      className="flex-1 py-3 rounded-lg font-semibold border-2 transition-transform hover:scale-105"
                      style={{ borderColor: rgbToString(colors.accent), color: rgbToString(colors.accent) }}
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 'stopwatch':
        const { hours, minutes, seconds, milliseconds } = formatTime(stopwatchTime);
        return (
          <div className="flex-1 flex flex-col items-center justify-center widget-content p-6">
            <div className="w-full max-w-md space-y-6">
              <div
                className="text-6xl font-bold text-center tabular-nums"
                style={{ color: rgbToString(colors.clockText) }}
                aria-live="polite"
                aria-atomic="true"
              >
                {String(hours).padStart(2, '0')}:
                {String(minutes).padStart(2, '0')}:
                {String(seconds).padStart(2, '0')}
                <span className="text-3xl">.{String(milliseconds).padStart(2, '0')}</span>
              </div>
              
              <div className="flex gap-3">
                {!stopwatchRunning ? (
                  <button
                    onClick={stopwatchTime === 0 ? startStopwatch : pauseStopwatch}
                    className="flex-1 py-3 rounded-lg font-semibold text-white transition-transform hover:scale-105"
                    style={{ backgroundColor: rgbToString(colors.accent) }}
                  >
                    {stopwatchTime === 0 ? 'Start' : 'Resume'}
                  </button>
                ) : (
                  <>
                    <button
                      onClick={pauseStopwatch}
                      className="flex-1 py-3 rounded-lg font-semibold text-white transition-transform hover:scale-105"
                      style={{ backgroundColor: rgbToString(colors.accent) }}
                    >
                      Pause
                    </button>
                    <button
                      onClick={addLap}
                      className="flex-1 py-3 rounded-lg font-semibold border-2 transition-transform hover:scale-105"
                      style={{ borderColor: rgbToString(colors.accent), color: rgbToString(colors.accent) }}
                    >
                      Lap
                    </button>
                  </>
                )}
                {stopwatchTime > 0 && !stopwatchRunning && (
                  <button
                    onClick={resetStopwatch}
                    className="flex-1 py-3 rounded-lg font-semibold border-2 transition-transform hover:scale-105"
                    style={{ borderColor: rgbToString(colors.accent), color: rgbToString(colors.accent) }}
                  >
                    Reset
                  </button>
                )}
              </div>

              {laps.length > 0 && (
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  <h4 className="font-semibold">Laps</h4>
                  {laps.map((lap, index) => {
                    const lapTime = formatTime(lap);
                    return (
                      <div key={index} className="flex justify-between text-sm opacity-80">
                        <span>Lap {laps.length - index}</span>
                        <span className="tabular-nums">
                          {String(lapTime.hours).padStart(2, '0')}:
                          {String(lapTime.minutes).padStart(2, '0')}:
                          {String(lapTime.seconds).padStart(2, '0')}.
                          {String(lapTime.milliseconds).padStart(2, '0')}
                        </span>
                      </div>
                    );
                  }).reverse()}
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const baseStyles = {
    backgroundColor: rgbToString(colors.background),
    color: isDark ? '#fff' : '#000'
  };

  if (isWidgetMode) {
    return (
      <div
        ref={widgetRef}
        className="fixed shadow-2xl rounded-lg overflow-hidden transition-shadow hover:shadow-3xl"
        style={{
          ...baseStyles,
          left: `${widgetPosition.x}px`,
          top: `${widgetPosition.y}px`,
          width: `${widgetSize.width}px`,
          height: `${widgetSize.height}px`,
          cursor: isDraggingRef.current ? 'grabbing' : 'grab',
          zIndex: 9999
        }}
        onMouseDown={handleMouseDown}
        role="dialog"
        aria-label="Clock widget"
      >
        {/* Widget header */}
        <div
          className="flex items-center justify-between px-3 py-2 border-b"
          style={{ borderColor: rgbToString(colors.accent) }}
        >
          <div className="flex gap-2">
            <button
              onClick={() => setActiveView('clock')}
              className={`p-1.5 rounded transition-colors ${activeView === 'clock' ? 'opacity-100' : 'opacity-50'}`}
              style={{ backgroundColor: activeView === 'clock' ? rgbToString(colors.accent) : 'transparent' }}
              aria-label="Clock"
            >
              <Clock size={16} />
            </button>
            <button
              onClick={() => setActiveView('timer')}
              className={`p-1.5 rounded transition-colors ${activeView === 'timer' ? 'opacity-100' : 'opacity-50'}`}
              style={{ backgroundColor: activeView === 'timer' ? rgbToString(colors.accent) : 'transparent' }}
              aria-label="Timer"
            >
              <Timer size={16} />
            </button>
            <button
              onClick={() => setActiveView('stopwatch')}
              className={`p-1.5 rounded transition-colors ${activeView === 'stopwatch' ? 'opacity-100' : 'opacity-50'}`}
              style={{ backgroundColor: activeView === 'stopwatch' ? rgbToString(colors.accent) : 'transparent' }}
              aria-label="Stopwatch"
            >
              <Stopwatch size={16} />
            </button>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-1.5 rounded hover:opacity-70 transition-opacity"
              aria-label="Settings"
            >
              <Settings size={16} />
            </button>
            <button
              onClick={() => setIsWidgetMode(false)}
              className="p-1.5 rounded hover:opacity-70 transition-opacity"
              aria-label="Maximize to full screen"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        </div>

        {/* Widget content */}
        <div className="h-[calc(100%-40px)] flex flex-col">
          {renderContent()}
        </div>

        {/* Resize handle */}
        <div
          className="resize-handle absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize opacity-50 hover:opacity-100"
          onMouseDown={handleResizeMouseDown}
          style={{ backgroundColor: rgbToString(colors.accent) }}
          aria-label="Resize handle"
        />
      </div>
    );
  }

  // Full screen mode
  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-300"
      style={baseStyles}
    >
      {/* Header */}
      <header className="border-b" style={{ borderColor: rgbToString(colors.accent) }}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Clock App</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setIsWidgetMode(true)}
              className="p-2 rounded-lg hover:opacity-70 transition-opacity"
              style={{ backgroundColor: rgbToString(colors.accent) }}
              aria-label="Minimize to widget mode"
            >
              <Minimize2 size={20} />
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-lg hover:opacity-70 transition-opacity"
              style={{ backgroundColor: rgbToString(colors.accent) }}
              aria-label="Settings"
            >
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      {!showSettings && (
        <nav className="border-b" style={{ borderColor: rgbToString(colors.accent) }}>
          <div className="container mx-auto px-4">
            <div className="flex gap-1">
              {[
                { id: 'clock', icon: Clock, label: 'Clock' },
                { id: 'timer', icon: Timer, label: 'Timer' },
                { id: 'stopwatch', icon: Stopwatch, label: 'Stopwatch' }
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveView(id)}
                  className="flex items-center gap-2 px-6 py-3 font-medium transition-all"
                  style={{
                    borderBottom: activeView === id ? `3px solid ${rgbToString(colors.accent)}` : '3px solid transparent',
                    color: activeView === id ? rgbToString(colors.accent) : 'inherit'
                  }}
                  aria-current={activeView === id ? 'page' : undefined}
                >
                  <Icon size={20} />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}

      {/* Main content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="border-t py-4" style={{ borderColor: rgbToString(colors.accent) }}>
        <div className="container mx-auto px-4 text-center text-sm opacity-70">
          <p>Modern Clock App • Press Ctrl+Shift+W for widget mode</p>
        </div>
      </footer>
    </div>
  );
};

export default ClockApp;
