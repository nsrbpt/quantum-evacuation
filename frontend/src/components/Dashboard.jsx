import React from 'react';
import { Activity, ShieldAlert, Navigation, Clock, Users, Database, MapPin, Gauge, Waves, Wind, Sun, Moon, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard({ region, setRegion, threatData, isOptimizing, optimizedData, stormTrack, onStormParamChange, onRunOptimization, resetAlert }) {

  const [theme, setTheme] = React.useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('light-theme');
  };

  const windCategory = (w) => w >= 220 ? ['Cat 5', '#ef4444', 'bg-red-500/10'] : w >= 178 ? ['Cat 4', '#f97316', 'bg-orange-500/10'] : w >= 130 ? ['Cat 3', '#f59e0b', 'bg-amber-500/10'] : w >= 83 ? ['Cat 2', '#eab308', 'bg-yellow-500/10'] : ['Cat 1', '#10b981', 'bg-emerald-500/10'];
  const rainCategory  = (r) => r >= 300 ? ['Extreme', '#ef4444'] : r >= 200 ? ['Heavy', '#f97316'] : r >= 100 ? ['Moderate', '#f59e0b'] : ['Light', '#10b981'];

  const SliderRow = ({ label, icon: Icon, param, min, max, step, value, fmt }) => (
    <div className="slider-row-container">
      <div className="slider-label-row">
        <span className="slider-label"><Icon size={14} style={{verticalAlign: 'middle', marginRight: '6px'}} /> {label}</span>
        <span className="slider-value">{fmt(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onStormParamChange(param, parseFloat(e.target.value))}
        className="premium-slider"
      />
    </div>
  );
  
  const [showInfo, setShowInfo] = React.useState(false);

  return (
    <motion.div 
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="dashboard-panel"
    >
      <div className="dashboard-header">
          <div className="brand-section">
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >QUANEVAC</motion.h1>
            <p>Hybrid Quantum Strategy Unit</p>
          </div>
          
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <motion.div 
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.9 }}
               onClick={() => setShowInfo(!showInfo)}
               style={{ cursor: 'pointer', opacity: 0.6 }}
            >
              <Activity size={18} />
            </motion.div>

            <motion.div 
              className="theme-toggle-container"
              onClick={toggleTheme}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {theme === 'dark' ? (
                <Sun className="theme-icon" size={18} />
              ) : (
                <Moon className="theme-icon" size={18} />
              )}
            </motion.div>

            <div className="region-selector">
              <MapPin size={12} style={{ color: 'var(--accent-cyan)' }} />
              <select 
                className="premium-select"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
              >
                <option value="Puri">PURI HUB</option>
                <option value="Bhubaneswar">BBSR UNIT</option>
                <option value="Cuttack">CTC UNIT</option>
              </select>
            </div>
          </div>
        </div>

      <AnimatePresence>
        {showInfo && (
          <motion.div 
            initial={{ height: 0, opacity: 0, marginBottom: 0 }}
            animate={{ height: "auto", opacity: 1, marginBottom: 20 }}
            exit={{ height: 0, opacity: 0, marginBottom: 0 }}
            className="narrative-box-v2"
            style={{ overflow: 'hidden' }}
          >
            <div style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px', fontSize: '0.8rem', lineHeight: '1.6' }}>
              <strong>Operational Context:</strong> The 2019 Cyclone Fani evacuation secured 1.2M people but consumed critical decision windows. 
              Quanevac integrates <strong>QAOA Quantum Circuits</strong> with ML risk models to deliver optimal routing in milliseconds.
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Threat Level Box */}
      <AnimatePresence mode="wait">
        {threatData && (
          <motion.div 
            key={threatData.level}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`threat-box-v2 ${threatData.level.toLowerCase()}`}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="threat-message">
                <span style={{ fontWeight: 800, color: 'var(--status-critical)', marginRight: '8px' }}>
                  ALERT:
                </span>
                {threatData.message}
              </div>
              <ShieldAlert size={20} color="var(--status-critical)" className="animate-pulse" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Storm Parameters ─────────────────────────────────────── */}
      <div className="storm-params-container">
        <div className="section-tag">
          ⚡ STRATEGIC PARAMETERS
        </div>

        <SliderRow label={`Storm Radius`} icon={Gauge}   param="radius_km"       min={20}  max={150} step={5}  value={stormTrack?.radius_km ?? 50}       fmt={v => `${v} km`} />

        <SliderRow label={`Wind Speed`} icon={Wind}           param="wind_speed_kmh"  min={50}  max={220} step={5}  value={stormTrack?.wind_speed_kmh ?? 150}
          fmt={v => { const [cat, col] = windCategory(v); return <><span style={{color: col, fontWeight: 700}}>{cat}</span> · {v} km/h</>; }} />

        <SliderRow label={`Rainfall`} icon={Waves}   param="rainfall_mm"     min={50}  max={400} step={10} value={stormTrack?.rainfall_mm ?? 200}
          fmt={v => { const [cat, col] = rainCategory(v); return <><span style={{color: col, fontWeight: 700}}>{cat}</span> · {v} mm</>; }} />
      </div>

      <motion.button 
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`btn-quantum ${optimizedData ? 'btn-reset' : ''}`}
        onClick={optimizedData ? resetAlert : onRunOptimization}
        disabled={isOptimizing}
      >
        {isOptimizing ? (
          <>
            <Activity className="animate-spin-slow" size={18} />
            SYNCING QUANTUM CIRCUIT...
          </>
        ) : optimizedData ? (
          <>
            <Navigation size={18} />
            Reset Command Plans
          </>
        ) : (
          <>
            <Zap size={18} />
            Initiate Quantum Optimization
          </>
        )}
      </motion.button>

      <AnimatePresence>
        {optimizedData && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {/* ── Quick stats ──────────────────────────────────────── */}
            <div className="metrics-grid-v2">
              <div className="metric-card-v2 purple">
                <div className="m-title">ML Pipeline</div>
                <div className="m-value">{optimizedData.ml_execution_time_ms} ms</div>
              </div>
              <div className="metric-card-v2 blue">
                <div className="m-title">QAOA Circuit</div>
                <div className="m-value">{optimizedData.quantum_execution_time_ms} ms</div>
              </div>
              <div className="metric-card-v2 cyan span-2">
                <div className="m-title">People Secured</div>
                <div className="m-value">
                  <Users size={18} />
                  {optimizedData.metrics.people_secured.toLocaleString()}
                </div>
              </div>
              <div className="metric-card-v2 emerald span-2 highlight">
                <div className="m-title">Overall QAOA Advantage</div>
                <div className="m-value">
                  <Clock size={22} />
                  {optimizedData.metrics.time_reduction_percentage}%
                </div>
                <p className="m-legend">Weighted across Clearance Time, Load Balance, and Risk Exposure</p>
              </div>
            </div>

            {/* ── Genuine QAOA vs Classical comparison ─────────────── */}
            <div className="comparison-table-container">
              <div className="table-header-tag">⚛️ ALGORITHMIC COMPARISON</div>
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="red">Classical</th>
                    <th className="green">QAOA Hybrid</th>
                    <th className="purple">Imp.</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: 'Avg Time', cVal: `${optimizedData.comparison.classical.avg_clearance_hrs}h`, qVal: `${optimizedData.comparison.quantum.avg_clearance_hrs}h`, val: optimizedData.comparison.improvements.clearance_time_reduction_pct },
                    { label: 'Load Bal.', cVal: `${optimizedData.comparison.classical.load_balance_std_pct}%`, qVal: `${optimizedData.comparison.quantum.load_balance_std_pct}%`, val: optimizedData.comparison.improvements.load_balance_improvement_pct },
                    { label: 'Risk Exp.', cVal: optimizedData.comparison.classical.total_risk_exposure, qVal: optimizedData.comparison.quantum.total_risk_exposure, val: optimizedData.comparison.improvements.risk_exposure_reduction_pct },
                    { label: 'Hi-Risk %', cVal: `${optimizedData.comparison.classical.high_risk_routes_pct}%`, qVal: `${optimizedData.comparison.quantum.high_risk_routes_pct}%`, val: optimizedData.comparison.improvements.high_risk_routes_reduced_pct },
                  ].map((row, i) => (
                    <tr key={i}>
                      <td className="lb">{row.label}</td>
                      <td className="cv">{row.cVal}</td>
                      <td className="qv">{row.qVal}</td>
                      <td className={`iv ${row.val > 0 ? 'pos' : 'neg'}`}>{row.val > 0 ? `↓${row.val}%` : `${row.val}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="shelter-capacity-section">
              <h3><Database size={16}/> Shelter Capacity Status</h3>
              {optimizedData.shelters.map((s, i) => {
                const percent = (s.current_occupancy / s.max_capacity) * 100;
                const fillClass = percent > 90 ? 'critical' : percent > 70 ? 'risk' : 'safe';
                return (
                  <div className="shelter-bar-container" key={i}>
                    <div className="shelter-bar-header">
                      <span>{s.name}</span>
                      <span className="count">
                        {s.current_occupancy.toLocaleString()} / {s.max_capacity.toLocaleString()}
                      </span>
                    </div>
                    <div className="progress-bar-bg-v2">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(percent, 100)}%` }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className={`progress-bar-fill-v2 ${fillClass}`} 
                      ></motion.div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="priority-list-v2">
              <h3>Evacuation Priority Sequence</h3>
              {optimizedData.assignments.slice(0, 5).map((assignment, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="route-item-v2" 
                  key={i}
                >
                  <div className="r-header">
                    <span className="r-name">{assignment.village_name}</span>
                    <span className={`r-badge ${assignment.status.toLowerCase().replace(' ', '-')}`}>
                      {assignment.status}
                    </span>
                  </div>
                  <div className="r-details">
                    <span>to {assignment.assigned_shelter_name}</span>
                    <span className="r-time">{assignment.estimated_time_hrs} hrs</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="emergency-section">
        <EmergencyAlert region={region} optimizedData={optimizedData} />
      </div>

      {!optimizedData && !isOptimizing && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="empty-state"
        >
          <ShieldAlert size={48} />
          <p>Click map to place storm core,<br/>then initialize Quantum Optimization.</p>
        </motion.div>
      )}
    </motion.div>
  );
}

function EmergencyAlert({ region, optimizedData }) {
  const [status, setStatus] = React.useState('idle'); // idle, transmitting, sent, error

  const handleAlert = async () => {
    setStatus('transmitting');
    
    try {
      const response = await fetch('http://localhost:8000/api/emergency/alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          region: region,
          people_secured: optimizedData?.metrics?.people_secured || 0,
          time_reduction: optimizedData?.metrics?.time_reduction_percentage || 0
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        setStatus('sent');
        console.log("Alert response:", data);
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error("Alert failed:", err);
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <>
      <motion.button
        className={`btn-sos ${status === 'error' ? 'bg-red-900' : ''}`}
        onClick={handleAlert}
        disabled={status !== 'idle'}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {status === 'idle' && (
          <>
            <ShieldAlert size={20} />
            BROADCAST EMERGENCY ALERT
            <div className="sos-glow" />
          </>
        )}
        {status === 'transmitting' && (
          <div style={{ width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Activity className="animate-spin-slow" size={18} />
              DISPATCHING EMERGENCY ALERT...
            </div>
            <div className="transmitting-bar">
              <div className="transmitting-fill" />
            </div>
          </div>
        )}
        {status === 'sent' && (
          <>
            <Navigation size={20} />
            SMS ALERT DISPATCHED
          </>
        )}
        {status === 'error' && (
          <>
            <ShieldAlert size={20} />
            API CONNECTION FAILED
          </>
        )}
      </motion.button>
      
      <AnimatePresence>
        {status === 'sent' && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="alert-status-container"
          >
            <Activity size={16} color="#10b981" />
            <span className="alert-status-msg">
              Signal received by NDMA Control Hub. Units standby.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
      
      <p style={{ textAlign: 'center', fontSize: '0.65rem', color: '#475569', marginTop: '10px' }}>
        * Simulation alert: Broadcasts optimized plan to mock tactical responders.
      </p>
    </>
  );
}
