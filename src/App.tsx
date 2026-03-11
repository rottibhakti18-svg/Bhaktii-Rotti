/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Shield, 
  Search, 
  Activity, 
  FileText, 
  LayoutDashboard, 
  AlertTriangle, 
  Globe, 
  Database, 
  Code, 
  CheckCircle2, 
  ArrowRight,
  Terminal,
  Cpu,
  Lock,
  Zap,
  Github,
  User,
  Building,
  Calendar,
  ExternalLink,
  ChevronRight,
  BarChart3,
  PieChart as PieChartIcon,
  Info
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---

type Section = 'overview' | 'dashboard' | 'osint' | 'ioc' | 'report' | 'code' | 'recommendations';

interface ThreatData {
  name: string;
  count: number;
  color: string;
}

interface IOCData {
  name: string;
  value: number;
  color: string;
}

// --- Mock Data ---

const THREAT_DISTRIBUTION: ThreatData[] = [
  { name: 'Phishing', count: 45, color: '#3b82f6' },
  { name: 'Ransomware', count: 28, color: '#ef4444' },
  { name: 'DDoS', count: 35, color: '#f59e0b' },
  { name: 'Malware', count: 52, color: '#10b981' },
  { name: 'SQL Injection', count: 18, color: '#8b5cf6' },
];

const IOC_CATEGORIES: IOCData[] = [
  { name: 'Network IOC', value: 40, color: '#3b82f6' },
  { name: 'Domain IOC', value: 35, color: '#10b981' },
  { name: 'File Hash IOC', value: 25, color: '#ef4444' },
];

const RECENT_ALERTS = [
  { id: 1, type: 'Phishing', target: 'hr-portal.company.com', severity: 'High', time: '2 mins ago' },
  { id: 2, type: 'DDoS', target: 'api-gateway-01', severity: 'Critical', time: '15 mins ago' },
  { id: 3, type: 'Suspicious Domain', target: 'secure-login-theta.net', severity: 'Medium', time: '1 hour ago' },
  { id: 4, type: 'Malware Hash', target: 'invoice_992.exe', severity: 'High', time: '3 hours ago' },
];

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active: boolean, 
  onClick: () => void 
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center w-full gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 rounded-lg group",
      active 
        ? "bg-blue-600/10 text-blue-400 border border-blue-600/20" 
        : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-blue-400" : "text-zinc-500 group-hover:text-zinc-300")} />
    {label}
  </button>
);

const StatCard = ({ label, value, icon: Icon, trend, color }: any) => (
  <div className="p-5 border glass-card rounded-xl border-zinc-800/50">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">{label}</p>
        <h3 className="mt-2 text-2xl font-bold text-zinc-100">{value}</h3>
        {trend && (
          <p className={cn("mt-1 text-xs font-medium", trend.startsWith('+') ? "text-emerald-400" : "text-rose-400")}>
            {trend} <span className="text-zinc-500 font-normal">vs last week</span>
          </p>
        )}
      </div>
      <div className={cn("p-2 rounded-lg", color)}>
        <Icon className="w-5 h-5 text-white" />
      </div>
    </div>
  </div>
);

const CodeBlock = ({ code, language = "python" }: { code: string, language?: string }) => (
  <div className="relative group">
    <div className="absolute right-4 top-4 opacity-0 group-hover:opacity-100 transition-opacity">
      <span className="text-[10px] font-mono text-zinc-500 uppercase">{language}</span>
    </div>
    <pre className="p-6 overflow-x-auto text-sm font-mono leading-relaxed border rounded-xl bg-zinc-950 border-zinc-800 text-zinc-300">
      <code>{code}</code>
    </pre>
  </div>
);

// --- Sections ---

const OverviewSection = () => (
  <div className="space-y-8 max-w-4xl">
    <section>
      <h2 className="text-3xl font-bold text-zinc-100 mb-4">Project Overview</h2>
      <p className="text-zinc-400 leading-relaxed text-lg">
        In today's hyper-connected digital landscape, threat monitoring has become the cornerstone of organizational security. 
        As a Threat Monitoring Intern at <span className="text-blue-400 font-semibold">Theta Dynamics Pvt. Ltd</span>, 
        this project encapsulates the methodologies and tools used to identify, analyze, and mitigate cyber threats.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        {[
          { icon: Shield, title: "Phishing", desc: "Detection of deceptive communications designed to steal sensitive data." },
          { icon: Lock, title: "Ransomware", desc: "Monitoring for encryption-based attacks that hold data hostage." },
          { icon: Zap, title: "DDoS", desc: "Identifying traffic surges intended to overwhelm network resources." }
        ].map((item, i) => (
          <div key={i} className="p-6 border border-zinc-800 rounded-xl bg-zinc-900/50">
            <item.icon className="w-8 h-8 text-blue-500 mb-4" />
            <h4 className="font-bold text-zinc-200 mb-2">{item.title}</h4>
            <p className="text-sm text-zinc-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="pt-8 border-t border-zinc-800">
      <h2 className="text-2xl font-bold text-zinc-100 mb-4">Problem Statement</h2>
      <div className="p-6 rounded-xl bg-rose-500/5 border border-rose-500/20">
        <p className="text-zinc-300 leading-relaxed">
          Organizations face a relentless surge in cyber threats where attackers leverage Open Source Intelligence (OSINT) 
          to map attack surfaces. Publicly available domain data, subdomains, and IP addresses are often the first 
          reconnaissance points for sophisticated attacks. Without a structured monitoring system, these early 
          indicators of compromise (IOCs) go unnoticed until an actual breach occurs.
        </p>
      </div>
    </section>

    <section className="pt-8 border-t border-zinc-800">
      <h2 className="text-2xl font-bold text-zinc-100 mb-4">Project Objectives</h2>
      <ul className="space-y-4">
        {[
          "Real-time monitoring of cyber threat landscapes (Phishing, Ransomware, DDoS).",
          "Automated OSINT investigation of suspicious domains and subdomains.",
          "Centralized collection and categorization of Indicators of Compromise (IOCs).",
          "Generation of actionable threat intelligence reports for SOC teams.",
          "Providing strategic security recommendations based on observed patterns."
        ].map((obj, i) => (
          <li key={i} className="flex items-start gap-3 text-zinc-400">
            <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
            <span>{obj}</span>
          </li>
        ))}
      </ul>
    </section>

    <section className="pt-8 border-t border-zinc-800">
      <h2 className="text-2xl font-bold text-zinc-100 mb-6">System Architecture</h2>
      <div className="relative p-8 border border-zinc-800 rounded-2xl bg-zinc-900/30 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500" />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
          <div className="p-4 border border-zinc-700 rounded-lg text-center bg-zinc-800/50">
            <Globe className="w-6 h-6 mx-auto mb-2 text-blue-400" />
            <span className="text-xs font-bold">OSINT Sources</span>
          </div>
          <div className="hidden md:block text-center"><ArrowRight className="mx-auto text-zinc-600" /></div>
          <div className="p-6 border border-blue-500/30 rounded-xl text-center bg-blue-500/5 col-span-1 md:col-span-1">
            <Cpu className="w-8 h-8 mx-auto mb-3 text-blue-500" />
            <span className="text-sm font-bold block">Analysis Engine</span>
            <span className="text-[10px] text-zinc-500 uppercase">Threat Identification</span>
          </div>
          <div className="hidden md:block text-center"><ArrowRight className="mx-auto text-zinc-600" /></div>
          <div className="p-4 border border-zinc-700 rounded-lg text-center bg-zinc-800/50">
            <LayoutDashboard className="w-6 h-6 mx-auto mb-2 text-emerald-400" />
            <span className="text-xs font-bold">SOC Dashboard</span>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-4">
          <div className="text-center p-2 border border-zinc-800 rounded bg-zinc-900/50 text-[10px] text-zinc-500 font-mono">IOC DATABASE</div>
          <div className="text-center p-2 border border-zinc-800 rounded bg-zinc-900/50 text-[10px] text-zinc-500 font-mono">WHOIS REPOSITORY</div>
          <div className="text-center p-2 border border-zinc-800 rounded bg-zinc-900/50 text-[10px] text-zinc-500 font-mono">THREAT FEEDS</div>
        </div>
      </div>
    </section>
  </div>
);

const DashboardSection = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard label="Total Threats" value="1,284" icon={Shield} trend="+12%" color="bg-blue-600" />
      <StatCard label="Active IOCs" value="452" icon={Database} trend="+5.4%" color="bg-emerald-600" />
      <StatCard label="Critical Alerts" value="18" icon={AlertTriangle} trend="-2%" color="bg-rose-600" />
      <StatCard label="OSINT Queries" value="89" icon={Search} trend="+24%" color="bg-amber-600" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 p-6 border glass-card rounded-2xl border-zinc-800/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            Cyber Threat Distribution
          </h3>
          <span className="text-xs text-zinc-500">Last 30 Days</span>
        </div>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={THREAT_DISTRIBUTION}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                itemStyle={{ color: '#fafafa' }}
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {THREAT_DISTRIBUTION.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
          This bar graph represents the frequency of different attack vectors identified by the monitoring engine. 
          <span className="text-emerald-400"> Malware</span> and <span className="text-blue-400">Phishing</span> remain the most prevalent threats.
        </p>
      </div>

      <div className="p-6 border glass-card rounded-2xl border-zinc-800/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-zinc-100 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-emerald-500" />
            IOC Categories
          </h3>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={IOC_CATEGORIES}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {IOC_CATEGORIES.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
              />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-xs text-zinc-500 leading-relaxed">
          Distribution of Indicators of Compromise. <span className="text-blue-400">Network IOCs</span> (IPs/Ports) constitute the largest portion of collected intelligence.
        </p>
      </div>
    </div>

    <div className="p-6 border glass-card rounded-2xl border-zinc-800/50">
      <h3 className="text-lg font-bold text-zinc-100 mb-4 flex items-center gap-2">
        <Activity className="w-5 h-5 text-rose-500" />
        Recent Threat Alerts
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-zinc-800">
              <th className="pb-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Type</th>
              <th className="pb-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Target/Source</th>
              <th className="pb-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Severity</th>
              <th className="pb-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Time</th>
              <th className="pb-3 text-xs font-medium text-zinc-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {RECENT_ALERTS.map((alert) => (
              <tr key={alert.id} className="group hover:bg-zinc-800/30 transition-colors">
                <td className="py-4">
                  <span className="text-sm font-medium text-zinc-200">{alert.type}</span>
                </td>
                <td className="py-4">
                  <span className="text-sm font-mono text-zinc-400">{alert.target}</span>
                </td>
                <td className="py-4">
                  <span className={cn(
                    "px-2 py-1 rounded text-[10px] font-bold uppercase",
                    alert.severity === 'Critical' ? "bg-rose-500/10 text-rose-500" :
                    alert.severity === 'High' ? "bg-orange-500/10 text-orange-500" :
                    "bg-amber-500/10 text-amber-500"
                  )}>
                    {alert.severity}
                  </span>
                </td>
                <td className="py-4 text-xs text-zinc-500">{alert.time}</td>
                <td className="py-4">
                  <button className="text-zinc-500 hover:text-blue-400 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const OSINTSection = () => {
  const [domain, setDomain] = useState('suspicious-login-portal.net');
  const [loading, setLoading] = useState(false);

  const handleInvestigate = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-bold text-zinc-100 mb-4">OSINT Domain Investigation</h2>
        <p className="text-zinc-400 mb-6">
          This module automates the reconnaissance phase of threat monitoring, gathering publicly available information to assess domain risk.
        </p>
        
        <div className="flex gap-3 p-4 border border-zinc-800 rounded-xl bg-zinc-900/50">
          <div className="relative flex-1">
            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-sm focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter domain to investigate..."
            />
          </div>
          <button 
            onClick={handleInvestigate}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            {loading ? <Activity className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            Investigate
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 border border-zinc-800 rounded-xl bg-zinc-900/30">
          <h4 className="text-sm font-bold text-zinc-300 mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 text-blue-400" />
            WHOIS Information
          </h4>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex justify-between py-1 border-b border-zinc-800/50">
              <span className="text-zinc-500">Registrar:</span>
              <span className="text-zinc-300">NameCheap, Inc.</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/50">
              <span className="text-zinc-500">Created:</span>
              <span className="text-zinc-300">2026-03-05 (6 days ago)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/50">
              <span className="text-zinc-500">Expires:</span>
              <span className="text-zinc-300">2027-03-05</span>
            </div>
            <div className="flex justify-between py-1 border-b border-zinc-800/50">
              <span className="text-zinc-500">Status:</span>
              <span className="text-rose-400 font-bold">Recently Registered</span>
            </div>
          </div>
        </div>

        <div className="p-6 border border-zinc-800 rounded-xl bg-zinc-900/30">
          <h4 className="text-sm font-bold text-zinc-300 mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-400" />
            Subdomain Discovery
          </h4>
          <div className="space-y-2">
            {['admin.suspicious-login-portal.net', 'mail.suspicious-login-portal.net', 'dev.suspicious-login-portal.net'].map((sub, i) => (
              <div key={i} className="flex items-center justify-between p-2 rounded bg-zinc-950 border border-zinc-800/50">
                <span className="text-xs font-mono text-zinc-400">{sub}</span>
                <span className="text-[10px] text-zinc-600">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 border border-zinc-800 rounded-xl bg-zinc-900/30">
        <h4 className="text-sm font-bold text-zinc-300 mb-4 flex items-center gap-2">
          <Terminal className="w-4 h-4 text-amber-400" />
          Public IP Analysis (Shodan/VirusTotal)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 uppercase block mb-1">IP Address</span>
            <span className="text-sm font-mono text-zinc-200">185.234.12.88</span>
          </div>
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 uppercase block mb-1">Location</span>
            <span className="text-sm text-zinc-200">Netherlands (NL)</span>
          </div>
          <div className="p-4 rounded-lg bg-zinc-950 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 uppercase block mb-1">Reputation</span>
            <span className="text-sm text-rose-500 font-bold">Malicious (4/68)</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const CodeSection = () => (
  <div className="space-y-8">
    <section>
      <h2 className="text-2xl font-bold text-zinc-100 mb-4">Example Implementation Code</h2>
      <p className="text-zinc-400 mb-6">
        Python scripts used during the internship for automating threat monitoring tasks.
      </p>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-bold text-zinc-300 mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-400" />
            1. WHOIS Domain Lookup
          </h4>
          <CodeBlock code={`import whois

def check_domain(domain_name):
    try:
        w = whois.whois(domain_name)
        print(f"Domain: {domain_name}")
        print(f"Registrar: {w.registrar}")
        print(f"Creation Date: {w.creation_date}")
        print(f"Expiration Date: {w.expiration_date}")
        
        # Check for DGA or suspicious age
        if w.creation_date:
            # Logic to flag domains < 30 days old
            pass
    except Exception as e:
        print(f"Error: {e}")

check_domain("suspicious-site.com")`} />
        </div>

        <div>
          <h4 className="text-sm font-bold text-zinc-300 mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            2. IP Reputation Checking (VirusTotal API)
          </h4>
          <CodeBlock code={`import requests

def check_ip_reputation(ip_address, api_key):
    url = f"https://www.virustotal.com/api/v3/ip_addresses/{ip_address}"
    headers = {"x-apikey": api_key}
    
    response = requests.get(url, headers=headers)
    if response.status_code == 200:
        data = response.json()
        stats = data['data']['attributes']['last_analysis_stats']
        print(f"Malicious detections: {stats['malicious']}")
        return stats['malicious'] > 0
    return False`} />
        </div>

        <div>
          <h4 className="text-sm font-bold text-zinc-300 mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-rose-400" />
            3. IOC Categorization
          </h4>
          <CodeBlock code={`def categorize_ioc(ioc_value):
    if "." in ioc_value and ioc_value.replace(".", "").isdigit():
        return "Network IP"
    elif "." in ioc_value and not ioc_value.replace(".", "").isdigit():
        return "Domain"
    elif len(ioc_value) in [32, 40, 64]: # MD5, SHA1, SHA256
        return "File Hash"
    return "Unknown"`} />
        </div>
      </div>
    </section>
  </div>
);

const ReportSection = () => (
  <div className="space-y-8 max-w-4xl">
    <section className="p-8 border border-zinc-800 rounded-2xl bg-zinc-900/50">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Threat Monitoring Report</h2>
          <p className="text-sm text-zinc-500">Generated for SOC Team - Theta Dynamics</p>
        </div>
        <div className="text-right">
          <p className="text-xs font-mono text-zinc-500">REF: TD-SOC-2026-001</p>
          <p className="text-xs font-mono text-zinc-500">DATE: March 11, 2026</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-4 rounded-lg bg-rose-500/10 border border-rose-500/20">
          <h4 className="text-sm font-bold text-rose-500 mb-2 uppercase tracking-wider">Executive Summary</h4>
          <p className="text-sm text-zinc-300 leading-relaxed">
            During the monitoring period, a significant spike in <span className="font-bold">recently registered domains</span> mimicking 
            internal portals was observed. OSINT investigation revealed these domains are hosted on infrastructure 
            previously associated with phishing campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-zinc-800 rounded-lg">
            <h5 className="text-xs font-bold text-zinc-500 mb-3 uppercase">Key Findings</h5>
            <ul className="text-xs space-y-2 text-zinc-400">
              <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-blue-500" /> 12 New Phishing Domains detected.</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-blue-500" /> 4 Malicious IPs blacklisted.</li>
              <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-blue-500" /> DDoS attempt mitigated on API gateway.</li>
            </ul>
          </div>
          <div className="p-4 border border-zinc-800 rounded-lg">
            <h5 className="text-xs font-bold text-zinc-500 mb-3 uppercase">Risk Analysis</h5>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-4 border-rose-500 flex items-center justify-center">
                <span className="text-lg font-bold text-rose-500">High</span>
              </div>
              <p className="text-[10px] text-zinc-500 leading-tight">
                Current threat level is elevated due to active reconnaissance activities targeting the finance department.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-800">
          <h4 className="text-sm font-bold text-zinc-300 mb-4">Collected IOCs</h4>
          <div className="grid grid-cols-1 gap-2">
            {[
              { type: 'Domain', val: 'login-theta-dynamics.com', risk: 'Critical' },
              { type: 'IP', val: '185.234.12.88', risk: 'High' },
              { type: 'Hash', val: 'e99a18c428cb38d5f260853678922e03', risk: 'Medium' }
            ].map((ioc, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded bg-zinc-950 border border-zinc-800/50 font-mono text-xs">
                <span className="text-zinc-500">[{ioc.type}]</span>
                <span className="text-zinc-300">{ioc.val}</span>
                <span className={cn(
                  "text-[10px] font-bold",
                  ioc.risk === 'Critical' ? "text-rose-500" : "text-orange-500"
                )}>{ioc.risk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </div>
);

const RecommendationsSection = () => (
  <div className="space-y-8 max-w-4xl">
    <h2 className="text-2xl font-bold text-zinc-100 mb-6">Security Recommendations</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        {
          title: "Security Awareness Training",
          desc: "Conduct regular phishing simulations and training for employees to recognize social engineering tactics.",
          icon: User,
          color: "text-blue-400"
        },
        {
          title: "Email Filtering Systems",
          desc: "Implement advanced SPF, DKIM, and DMARC policies to prevent domain spoofing and filter malicious attachments.",
          icon: Shield,
          color: "text-emerald-400"
        },
        {
          title: "Patch Management",
          desc: "Automate the deployment of security patches for all critical systems to close known vulnerabilities.",
          icon: Cpu,
          color: "text-purple-400"
        },
        {
          title: "Network Monitoring (IDS/SIEM)",
          desc: "Deploy Intrusion Detection Systems and SIEM solutions for real-time log analysis and anomaly detection.",
          icon: Activity,
          color: "text-rose-400"
        },
        {
          title: "Regular Data Backups",
          desc: "Maintain offline, encrypted backups of critical data to ensure resilience against ransomware attacks.",
          icon: Database,
          color: "text-amber-400"
        }
      ].map((rec, i) => (
        <div key={i} className="p-6 border border-zinc-800 rounded-xl bg-zinc-900/50 hover:border-zinc-700 transition-colors">
          <rec.icon className={cn("w-8 h-8 mb-4", rec.color)} />
          <h4 className="font-bold text-zinc-200 mb-2">{rec.title}</h4>
          <p className="text-sm text-zinc-500 leading-relaxed">{rec.desc}</p>
        </div>
      ))}
    </div>

    <section className="pt-8 border-t border-zinc-800">
      <h2 className="text-2xl font-bold text-zinc-100 mb-4">Future Enhancements</h2>
      <div className="space-y-4">
        {[
          { title: "AI-Based Threat Prediction", desc: "Using machine learning models to predict attack patterns before they manifest." },
          { title: "Automated SOC Alerts", desc: "Direct integration with ticketing systems for zero-touch incident response." },
          { title: "Real-time Dashboards", desc: "Live streaming of global threat feeds for proactive defense." }
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-zinc-400">{i + 1}</span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-zinc-200">{item.title}</h4>
              <p className="text-xs text-zinc-500">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>('overview');

  const renderSection = () => {
    switch (activeSection) {
      case 'overview': return <OverviewSection />;
      case 'dashboard': return <DashboardSection />;
      case 'osint': return <OSINTSection />;
      case 'code': return <CodeSection />;
      case 'report': return <ReportSection />;
      case 'recommendations': return <RecommendationsSection />;
      default: return <OverviewSection />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0a0a0b] text-zinc-100 cyber-grid">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800/50 bg-zinc-900/50 backdrop-blur-xl flex flex-col sticky top-0 h-screen">
        <div className="p-6 border-b border-zinc-800/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold leading-tight">THREAT<br/>MONITOR</h1>
              <span className="text-[10px] text-zinc-500 font-mono">v1.0.4-BETA</span>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="mb-4">
            <p className="px-4 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Main</p>
            <SidebarItem icon={FileText} label="Project Overview" active={activeSection === 'overview'} onClick={() => setActiveSection('overview')} />
            <SidebarItem icon={LayoutDashboard} label="SOC Dashboard" active={activeSection === 'dashboard'} onClick={() => setActiveSection('dashboard')} />
          </div>

          <div className="mb-4">
            <p className="px-4 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Investigation</p>
            <SidebarItem icon={Search} label="OSINT Module" active={activeSection === 'osint'} onClick={() => setActiveSection('osint')} />
            <SidebarItem icon={Code} label="Code Implementation" active={activeSection === 'code'} onClick={() => setActiveSection('code')} />
          </div>

          <div className="mb-4">
            <p className="px-4 mb-2 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Reporting</p>
            <SidebarItem icon={Activity} label="Threat Report" active={activeSection === 'report'} onClick={() => setActiveSection('report')} />
            <SidebarItem icon={CheckCircle2} label="Recommendations" active={activeSection === 'recommendations'} onClick={() => setActiveSection('recommendations')} />
          </div>
        </nav>

        <div className="p-4 border-t border-zinc-800/50">
          <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                <User className="w-4 h-4 text-zinc-400" />
              </div>
              <div>
                <p className="text-xs font-bold">Bhakti Rotti</p>
                <p className="text-[10px] text-zinc-500">OJT-1 Intern</p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                <Building className="w-3 h-3" /> Theta Dynamics
              </div>
              <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                <Github className="w-3 h-3" /> rottibhakti18-svg
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-zinc-800/50 bg-zinc-900/30 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-medium text-zinc-400 flex items-center gap-2">
              Project
              <ChevronRight className="w-4 h-4 text-zinc-600" />
              <span className="text-zinc-100 capitalize">{activeSection.replace('-', ' ')}</span>
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-500 uppercase">System Online</span>
            </div>
            <button className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors">
              <Calendar className="w-5 h-5" />
            </button>
          </div>
        </header>

        <div className="p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
