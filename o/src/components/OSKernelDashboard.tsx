import React, { useState, useEffect } from "react";
import { SystemHardware, SystemProcess, SystemVariables } from "../types";
import { Cpu, HardDrive, Zap, Network, Activity, RotateCcw, Power, ShieldAlert, Sparkles, CheckCircle, Sliders } from "lucide-react";
import { motion } from "motion/react";

interface OSKernelDashboardProps {
  hardware: SystemHardware | null;
  processes: SystemProcess[];
  variables: SystemVariables;
  onRefresh: () => void;
  onControlProcess: (id: string, action: "START" | "STOP" | "RESTART") => void;
  onUpdateVariable: (key: string, value: any) => void;
  logAction: (msg: string) => void;
}

export default function OSKernelDashboard({
  hardware,
  processes,
  variables,
  onRefresh,
  onControlProcess,
  onUpdateVariable,
  logAction
}: OSKernelDashboardProps) {
  const [activeTab, setActiveTab] = useState<"METRICS" | "PROCESSES" | "CONFIG">("METRICS");
  const [editingVar, setEditingVar] = useState<string | null>(null);
  const [varValue, setVarValue] = useState<string>("");

  useEffect(() => {
    const interval = setInterval(() => {
      onRefresh();
    }, 4500);
    return () => clearInterval(interval);
  }, [onRefresh]);

  if (!hardware) {
    return (
      <div className="flex h-64 items-center justify-center border border-neutral-100 bg-neutral-50/50 rounded-lg p-6">
        <div className="flex flex-col items-center gap-2">
          <Activity className="w-8 h-8 animate-pulse text-neutral-800" />
          <span className="font-sans text-xs text-neutral-500">Initializing Core Infrastructure Diagnostician...</span>
        </div>
      </div>
    );
  }

  // Helper values
  const totalProcessesCount = processes.length;
  const runningProcessesCount = processes.filter(p => p.status === "RUNNING").length;
  const cpuPercent = hardware.cpuTotal;
  const ramPercent = parseFloat(((hardware.ramUsed / hardware.ramTotal) * 100).toFixed(1));

  const handleSaveVariable = (key: string) => {
    let parsedValue: any = varValue;
    if (key === "semanticTemperature") parsedValue = parseFloat(varValue);
    if (key === "maxStepsQuota") parsedValue = parseInt(varValue);
    if (key === "activeSandboxGasLimit") parsedValue = parseInt(varValue);
    if (key === "networkEnforceStrict") parsedValue = varValue === "true";

    onUpdateVariable(key, parsedValue);
    logAction(`Updated system parameter: ${key} -> ${varValue}`);
    setEditingVar(null);
  };

  const formatProcessName = (name: string) => {
    if (name.includes("Scheduler") || name.toUpperCase().includes("CORE")) return "Aesthetic Grid Plan (黄金比例布局网格)";
    if (name.includes("Memory") || name.toUpperCase().includes("VECTOR") || name.includes("DB")) return "Bespoke Material Archive (高定布料与纹理库)";
    if (name.includes("Validator") || name.toUpperCase().includes("CHECK") || name.includes("Guard")) return "Strict Contrast Law Validator (光影对比度约束机制)";
    if (name.includes("Collector") || name.toUpperCase().includes("SCRAPE") || name.includes("Catcher")) return "Aura Trend DNA Extractor (流行动力析出嗅探)";
    if (name.includes("Sandbox") || name.toUpperCase().includes("EDITOR") || name.includes("Atelier")) return "Visual Atelier Assembly (高奢画布渲染渲染区)";
    return name;
  };

  return (
    <div id="kernel-dashboard" className="border border-neutral-150 bg-neutral-50/40 rounded-xl p-6 flex flex-col h-[520px] shadow-sm font-sans">
      {/* Header telemetry bar with elegant tab pills */}
      <div className="flex justify-between items-center border-b border-neutral-200/50 pb-4 mb-5 shrink-0">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-neutral-800 animate-pulse" />
          <h2 className="font-sans font-medium text-xs tracking-wider text-neutral-900 uppercase">
            美学物理定律监视器与配置 (Aesthetic Laws & Constraints Balance)
          </h2>
        </div>
        <div className="flex gap-1 bg-neutral-100 p-1 rounded-lg border border-neutral-250/15 text-[10px]">
          {(["METRICS", "PROCESSES", "CONFIG"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded transition-colors cursor-pointer select-none text-[10.5px] font-medium ${
                activeTab === tab ? "bg-white text-neutral-900 shadow-sm font-semibold" : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {tab === "METRICS" ? "📊 比例度量" : tab === "PROCESSES" ? "⚙️ 调和进程" : "⚙️ 净化微参"}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Tab Content */}
      <div className="flex-grow overflow-y-auto pr-1 min-h-0">
        {activeTab === "METRICS" && (
          <div className="space-y-6">
            {/* Visual Dials / Progress blocks in elegant white */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* CPU load mapped to Visual Tension Density */}
              <div className="bg-white border border-neutral-200 rounded-lg p-4 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex justify-between items-center text-xs text-neutral-500 font-medium">
                    <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-neutral-800" /> 视觉张力指数 (Visual Tension)</span>
                    <span className="text-neutral-900 font-mono font-bold">{cpuPercent}%</span>
                  </div>
                  {/* Miniature Spark SVG Chart represent historical aesthetics */}
                  <div className="h-8 mt-3 overflow-hidden shrink-0">
                    <svg className="w-full h-full text-neutral-900" viewBox="0 0 100 20" preserveAspectRatio="none">
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        d={`M 0,${20 - (cpuPercent/6)} L 20,${15 - Math.random() * 5} L 40,${18 - Math.random() * 3} L 60,${20 - (cpuPercent/5)} L 80,10 L 100,${20 - (cpuPercent/5)}`}
                      />
                    </svg>
                  </div>
                </div>
                <div className="mt-3.5 text-[10px] text-neutral-400 font-mono">
                  律法权重: {hardware.gpuLoadUsed > 50 ? "自适应网格深度增强" : "基础网格重叠检测"}
                </div>
              </div>

              {/* RAM Usage mapped to Whitespace Air Ratio */}
              <div className="bg-white border border-neutral-200 rounded-lg p-4 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex justify-between items-center text-xs text-neutral-500 font-medium">
                    <span className="flex items-center gap-1.5"><HardDrive className="w-3.5 h-3.5 text-neutral-800" /> 空灵留白比例 (Grid Whitespace)</span>
                    <span className="text-neutral-900 font-mono font-bold">{ramPercent}%</span>
                  </div>
                  <div className="mt-4 space-y-1">
                    <div className="h-1.5 w-full bg-neutral-100/90 rounded overflow-hidden">
                      <div
                        className="h-full bg-neutral-900 transition-all duration-500"
                        style={{ width: `${ramPercent}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                      <span>已留空 {hardware.ramUsed} 像素比</span>
                      <span>1,024px 空气充沛上限</span>
                    </div>
                  </div>
                </div>
                <div className="mt-2.5 text-[10px] text-neutral-400 font-mono">
                  构图安全极限: 15% 绝对静默余度
                </div>
              </div>

              {/* Latency mapped to Composition Harmony Index */}
              <div className="bg-white border border-neutral-200 rounded-lg p-4 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex justify-between items-center text-xs text-neutral-500 font-medium">
                    <span className="flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-neutral-800" /> 构图秩序延时 (Order Latency)</span>
                    <span className="text-neutral-900 font-mono font-bold">{hardware.latencyMs} ms</span>
                  </div>
                  <div className="flex gap-2 justify-between items-center mt-3 bg-neutral-50 p-2.5 rounded border border-neutral-150 text-[10px] font-mono">
                    <div className="text-neutral-500">
                      光影对比度 (Glow Lightness): <span className="text-neutral-900 font-bold">{hardware.gpuLoadUsed}%</span>
                    </div>
                    <div className="w-1.5 h-1.5 bg-neutral-900 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="mt-3.5 text-[10px] text-neutral-400 font-mono">
                  空间感知对齐链路: 纯净零震颤
                </div>
              </div>
            </div>

            {/* Quick overview indicators */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 shadow-sm flex flex-col justify-between min-h-[110px]">
                <span className="text-[10px] font-sans text-neutral-400 uppercase tracking-widest block mb-2">构图微进程排班表 (Composition Pools)</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-display font-medium text-neutral-900">{runningProcessesCount}</span>
                  <span className="text-xs text-neutral-500">/ {totalProcessesCount} 个比例因数正在强力生效</span>
                </div>
                <div className="flex gap-1.5 mt-2 text-[9.5px] font-mono">
                  <span className="bg-neutral-900 text-white px-2 py-0.5 rounded">Aesthetic Laws Enforced</span>
                  <span className="bg-zinc-200 text-zinc-700 px-2 py-0.5 rounded">Contrast Secure</span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 shadow-sm flex flex-col justify-between min-h-[110px]">
                <div>
                  <span className="text-[10px] font-sans text-neutral-400 uppercase tracking-widest block mb-1">设计底座原子状态 (Layout Weights)</span>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-neutral-600 font-mono mt-1">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">美学温湿度:</span>
                      <span className="text-neutral-900 font-semibold">{variables.semanticTemperature}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">气流配额:</span>
                      <span className="text-neutral-900 font-semibold">{variables.activeSandboxGasLimit}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">极宽留白防火墙:</span>
                      <span className={variables.networkEnforceStrict ? "text-neutral-900 font-semibold" : "text-neutral-400"}>
                        {variables.networkEnforceStrict ? "强制高净" : "柔和兼容"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">排版极限步数:</span>
                      <span className="text-neutral-900 font-semibold">{variables.maxStepsQuota}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab("CONFIG")}
                  className="text-right text-[10px] text-neutral-600 hover:text-black font-semibold mt-2.5 flex items-center gap-1.5 self-end cursor-pointer"
                >
                  <Sliders className="w-3 h-3" /> 修改设计净化变量
                </button>
              </div>
            </div>
          </div>
        )}

        {/* System Process List with Translated Aesthetic Titles */}
        {activeTab === "PROCESSES" && (
          <div className="border border-neutral-200 rounded-lg overflow-hidden bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-neutral-50 text-neutral-500 border-b border-neutral-205 font-medium">
                    <th className="p-3">构图核心守护 factor</th>
                    <th className="p-3">美学范畴</th>
                    <th className="p-3 text-right">张力占用</th>
                    <th className="p-3 text-right">留白损耗</th>
                    <th className="p-3">状态</th>
                    <th className="p-3 text-right">自控制</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-700">
                  {processes.map(proc => (
                    <tr key={proc.id} className="hover:bg-neutral-50/50 transition-colors">
                      <td className="p-3 flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          proc.status === "RUNNING" ? "bg-neutral-900 animate-pulse" : proc.status === "SUSPENDED" ? "bg-neutral-300" : "bg-neutral-400"
                        }`}></span>
                        <span className="text-neutral-900 font-medium">{formatProcessName(proc.name)}</span>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-100 text-neutral-500 uppercase font-mono tracking-wider">
                          {proc.type === "DAEMON" ? "经典律律法" : proc.type === "CRITICAL" ? "高阶强制约束" : "用户自定义指令"}
                        </span>
                      </td>
                      <td className="p-3 text-right text-neutral-500 font-mono">{proc.cpu}%</td>
                      <td className="p-3 text-right text-neutral-500 font-mono">{proc.ram}MB</td>
                      <td className="p-3">
                        <span className={`text-[10px] uppercase font-bold tracking-wider ${
                          proc.status === "RUNNING" ? "text-neutral-900" : proc.status === "SUSPENDED" ? "text-neutral-400" : "text-neutral-500"
                        }`}>
                          {proc.status === "RUNNING" ? "进行中" : "挂起"}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="inline-flex gap-1.5">
                          {proc.status === "RUNNING" ? (
                            <button
                              onClick={() => onControlProcess(proc.id, "STOP")}
                              className="text-neutral-400 hover:text-black p-0.5 rounded cursor-pointer transition-colors"
                              title="挂起该比率约束"
                            >
                              <Power className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              onClick={() => onControlProcess(proc.id, "START")}
                              className="text-neutral-400 hover:text-black p-0.5 rounded cursor-pointer transition-colors"
                              title="重新开启美学约束"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                            </button>
                          )}
                          <button
                            onClick={() => onControlProcess(proc.id, "RESTART")}
                            className="text-neutral-400 hover:text-black p-0.5 rounded cursor-pointer transition-colors"
                            title="热重载该美学进程"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* System environment parameter controllers */}
        {activeTab === "CONFIG" && (
          <div className="space-y-4 text-xs font-sans">
            <span className="text-[10.5px] text-neutral-400 block uppercase tracking-wider border-b border-neutral-150 pb-2 mb-3">
              设计自适应微调变量 (Surgical Aesthetic Tuning Variables)
            </span>

            <div className="space-y-3.5">
              {/* Variable 1: Temperature */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white border border-neutral-200 rounded-lg shadow-sm">
                <div>
                  <div className="font-semibold text-neutral-800">1. 创意扩散温标 (semanticTemperature)</div>
                  <div className="text-[11px] text-neutral-400 leading-relaxed">限制美学引擎在字重搭配与负空间组织时的自由发散程度。数值越低，排版比例越接近至圣极简格调。</div>
                </div>
                <div className="flex items-center gap-2">
                  {editingVar === "semanticTemperature" ? (
                    <div className="flex gap-1">
                      <input
                        type="number"
                        step="0.1"
                        min="0.0"
                        max="1.5"
                        value={varValue}
                        onChange={e => setVarValue(e.target.value)}
                        className="bg-white text-neutral-900 px-2 py-1 rounded w-16 border border-neutral-300 font-bold"
                      />
                      <button onClick={() => handleSaveVariable("semanticTemperature")} className="bg-black px-2.5 py-1 rounded text-[10px] uppercase font-bold text-white hover:bg-neutral-800 transition">确定</button>
                      <button onClick={() => setEditingVar(null)} className="text-neutral-400 hover:text-neutral-800 px-1 py-1 text-[10px]">取消</button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-900 font-semibold font-mono">{variables.semanticTemperature}</span>
                      <button
                        onClick={() => { setEditingVar("semanticTemperature"); setVarValue(String(variables.semanticTemperature)); }}
                        className="text-[10px] uppercase bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-2.5 py-1 rounded cursor-pointer transition border border-neutral-200"
                      >
                        微调
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Variable 2: Gas Limit */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white border border-neutral-200 rounded-lg shadow-sm">
                <div>
                  <div className="font-semibold text-neutral-800">2. 自适应画面流速 (activeSandboxGasLimit)</div>
                  <div className="text-[11px] text-neutral-400 leading-relaxed">单次自适应布局编译过程的最大耗能消耗单位，用以遏制循环布局迭代溢出。</div>
                </div>
                <div className="flex items-center gap-2">
                  {editingVar === "activeSandboxGasLimit" ? (
                    <div className="flex gap-1">
                      <input
                        type="number"
                        step="10000"
                        min="10000"
                        max="1000000"
                        value={varValue}
                        onChange={e => setVarValue(e.target.value)}
                        className="bg-white text-neutral-900 px-2 py-1 rounded w-28 border border-neutral-300 font-bold"
                      />
                      <button onClick={() => handleSaveVariable("activeSandboxGasLimit")} className="bg-black px-2.5 py-1 rounded text-[10px] uppercase font-bold text-white hover:bg-neutral-800 transition">确定</button>
                      <button onClick={() => setEditingVar(null)} className="text-neutral-400 hover:text-neutral-800 px-1 py-1 text-[10px]">取消</button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <span className="text-neutral-900 font-semibold font-mono">{variables.activeSandboxGasLimit}</span>
                      <button
                        onClick={() => { setEditingVar("activeSandboxGasLimit"); setVarValue(String(variables.activeSandboxGasLimit)); }}
                        className="text-[10px] uppercase bg-neutral-100 hover:bg-neutral-200 text-neutral-700 px-2.5 py-1 rounded cursor-pointer transition border border-neutral-200"
                      >
                        微调
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Variable 3: Network firewall toggle */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-4 bg-white border border-neutral-200 rounded-lg shadow-sm">
                <div>
                  <div className="font-semibold text-neutral-800">3. 严苛空灵留白度约束 (networkEnforceStrict)</div>
                  <div className="text-[11px] text-neutral-400 leading-relaxed">置真时，强力开启负空间防护机制，过滤任何高对比、多色彩或破坏呼吸感的按钮堆叠。</div>
                </div>
                <div>
                  <button
                    onClick={() => {
                      const next = !variables.networkEnforceStrict;
                      onUpdateVariable("networkEnforceStrict", next);
                      logAction(`Switched firewall mode: networkEnforceStrict -> ${next}`);
                    }}
                    className={`px-3 py-1.5 rounded uppercase font-semibold text-[10.5px] border cursor-pointer select-none transition-all ${
                      variables.networkEnforceStrict
                        ? "bg-neutral-900 border-neutral-950 text-white shadow-sm"
                        : "bg-neutral-100 text-neutral-500 border-neutral-200 hover:text-neutral-900"
                    }`}
                  >
                    {variables.networkEnforceStrict ? "绝对克制模式 (严格生效中)" : "普通模式 (暂无画面级强制降噪)"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 shrink-0 text-[10px] font-mono text-neutral-400 border-t border-neutral-200/50 pt-3 flex items-center justify-between">
        <span>Aesthetic Core Ref: Athene-Cosmos Heuristics v1.0</span>
        <span>Secure Atelier Namespace Matrix: Grid Safe Mode</span>
      </div>
    </div>
  );
}
