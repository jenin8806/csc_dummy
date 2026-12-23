import React, { useEffect, useRef, useState } from 'react';

const NODES = [
  { id: 'WAN_INGRESS', label: 'WAN_INGRESS', x: 0.14, y: 0.24, role: 'EXTERNAL', port: '443/tcp' },
  { id: 'EDGE_WAF',    label: 'EDGE_WAF',    x: 0.36, y: 0.44, role: 'DEFENSE',  port: 'L7-FILTER' },
  { id: 'IDS_SENSOR',  label: 'IDS_SENSOR',  x: 0.22, y: 0.72, role: 'MONITOR',  port: 'SPAN-01' },
  { id: 'AUTH_GW',     label: 'AUTH_GW',     x: 0.56, y: 0.22, role: 'IAM',      port: 'mTLS' },
  { id: 'API_MESH',    label: 'API_MESH',    x: 0.62, y: 0.56, role: 'CORE',     port: '8443/tcp' },
  { id: 'VAULT_DB',    label: 'VAULT_DB',    x: 0.86, y: 0.32, role: 'SECURE',   port: 'AES-256' },
  { id: 'SIEM_SOC',    label: 'SIEM_SOC',    x: 0.82, y: 0.74, role: 'AUDIT',    port: 'SYSLOG' }
];

const EDGES = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 1], [2, 6],
  [3, 4], [3, 5], [4, 5], [4, 6], [5, 6]
];

const TELEMETRY_EVENTS = [
  { tag: 'WAF_DROP',  msg: 'src=185.220.101.42  rule=SQLI-942100  action=BLOCKED', level: 'alert' },
  { tag: 'IDS_MITG',  msg: 'port=22/tcp  pattern=SSH_BRUTEFORCE  status=MITIGATED', level: 'ok' },
  { tag: 'TLS_AUTH',  msg: 'node=VAULT_DB  cipher=TLS_AES_256_GCM  verified=TRUE', level: 'info' },
  { tag: 'CTF_SBOX',  msg: 'target=WEB_CHALL_04  payload=XSS_PROBE  contained=OK', level: 'ok' },
  { tag: 'NET_SCAN',  msg: 'src=45.155.205.91  syn_flood=1420pps  rate_limited', level: 'alert' },
  { tag: 'SIEM_SYNC', msg: 'hash=0x9f4a..c81e  integrity=VALID  latency=1.8ms', level: 'info' }
];

export default function SecurityTelemetryCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [logIndex, setLogIndex] = useState(0);
  const [blockedCount, setBlockedCount] = useState(142);

  useEffect(() => {
    const interval = setInterval(() => {
      setLogIndex((prev) => (prev + 1) % TELEMETRY_EVENTS.length);
      if (Math.random() > 0.45) {
        setBlockedCount((c) => c + 1);
      }
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: -1000, y: -1000, active: false };
    const packets = [];
    const ripples = [];
    const labels = [];

    const spawnPacket = (forcedThreat = false) => {
      const isThreat = forcedThreat || Math.random() < 0.28;
      const edgeIdx = isThreat
        ? (Math.random() < 0.6 ? 0 : 1) // WAN_INGRESS -> EDGE_WAF or IDS_SENSOR
        : Math.floor(Math.random() * EDGES.length);
      const [fromIdx, toIdx] = EDGES[edgeIdx];
      packets.push({
        fromIdx,
        toIdx,
        t: 0,
        speed: isThreat ? 0.013 + Math.random() * 0.006 : 0.008 + Math.random() * 0.007,
        isThreat
      });
    };

    // Seed initial packets
    for (let i = 0; i < 6; i++) {
      spawnPacket(i === 0);
    }

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    const onClick = () => {
      spawnPacket(true);
      spawnPacket(false);
    };

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('mouseleave', onMouseLeave);
    canvas.addEventListener('click', onClick);

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      const gridStep = 28;
      for (let gx = 0; gx < width; gx += gridStep) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Compute node pixel positions
      const pts = NODES.map((n) => ({
        ...n,
        px: n.x * width,
        py: n.y * height
      }));

      // Find hovered node
      let hoveredIdx = -1;
      if (mouse.active) {
        let minDist = 42;
        pts.forEach((p, idx) => {
          const d = Math.hypot(p.px - mouse.x, p.py - mouse.y);
          if (d < minDist) {
            minDist = d;
            hoveredIdx = idx;
          }
        });
      }

      // Draw edges
      EDGES.forEach(([a, b]) => {
        const p1 = pts[a];
        const p2 = pts[b];
        const isHighlighted = hoveredIdx === a || hoveredIdx === b;
        ctx.beginPath();
        ctx.moveTo(p1.px, p1.py);
        ctx.lineTo(p2.px, p2.py);
        ctx.strokeStyle = isHighlighted
          ? 'rgba(0, 229, 255, 0.45)'
          : 'rgba(148, 163, 184, 0.16)';
        ctx.lineWidth = isHighlighted ? 1.5 : 1;
        ctx.stroke();
      });

      // Periodically spawn packets
      if (tick % 38 === 0 && packets.length < 14) {
        spawnPacket(false);
      }

      // Update & draw packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const pkt = packets[i];
        pkt.t += pkt.speed;

        const p1 = pts[pkt.fromIdx];
        const p2 = pts[pkt.toIdx];
        const x = p1.px + (p2.px - p1.px) * pkt.t;
        const y = p1.py + (p2.py - p1.py) * pkt.t;

        // Motion trail
        const trailT = Math.max(0, pkt.t - 0.12);
        const tx = p1.px + (p2.px - p1.px) * trailT;
        const ty = p1.py + (p2.py - p1.py) * trailT;

        const color = pkt.isThreat ? '#ff6b35' : '#00e5ff';
        const grad = ctx.createLinearGradient(tx, ty, x, y);
        grad.addColorStop(0, 'rgba(0,0,0,0)');
        grad.addColorStop(1, color);

        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(x, y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = pkt.isThreat ? 2.2 : 1.6;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, pkt.isThreat ? 3 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        if (pkt.t >= 1) {
          if (pkt.isThreat) {
            ripples.push({ x: p2.px, y: p2.py, r: 6, alpha: 0.9, color: '#10b981' });
            labels.push({ x: p2.px, y: p2.py - 14, text: 'MITIGATED', alpha: 1 });
          } else {
            ripples.push({ x: p2.px, y: p2.py, r: 4, alpha: 0.45, color: '#00e5ff' });
          }
          packets.splice(i, 1);
        }
      }

      // Draw containment ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 0.65;
        rp.alpha -= 0.022;
        if (rp.alpha <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = rp.color === '#10b981'
          ? `rgba(16, 185, 129, ${rp.alpha})`
          : `rgba(0, 229, 255, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Draw floating mitigation labels
      ctx.font = '600 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let i = labels.length - 1; i >= 0; i--) {
        const lb = labels[i];
        lb.y -= 0.3;
        lb.alpha -= 0.018;
        if (lb.alpha <= 0) {
          labels.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(16, 185, 129, ${lb.alpha})`;
        ctx.fillText(lb.text, lb.x, lb.y);
      }

      // Draw nodes
      pts.forEach((p, idx) => {
        const isHovered = hoveredIdx === idx;
        const isDefense = p.role === 'DEFENSE' || p.role === 'SECURE';
        const nodeColor = p.role === 'EXTERNAL'
          ? '#ff6b35'
          : isDefense
            ? '#10b981'
            : '#00e5ff';

        // Outer ring
        ctx.beginPath();
        ctx.arc(p.px, p.py, isHovered ? 9 : 6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 13, 22, 0.92)';
        ctx.fill();
        ctx.strokeStyle = nodeColor;
        ctx.lineWidth = isHovered ? 2 : 1.4;
        ctx.stroke();

        // Inner core dot
        ctx.beginPath();
        ctx.arc(p.px, p.py, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        // Node label
        ctx.font = '600 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = isHovered ? '#ffffff' : 'rgba(226, 232, 240, 0.78)';
        ctx.fillText(p.label, p.px, p.py + 18);

        if (isHovered) {
          ctx.font = '500 8px "JetBrains Mono", monospace';
          ctx.fillStyle = nodeColor;
          ctx.fillText(`[${p.port}]`, p.px, p.py - 14);
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', onMouseMove);
      canvas.removeEventListener('mouseleave', onMouseLeave);
      canvas.removeEventListener('click', onClick);
    };
  }, []);

  const activeLog = TELEMETRY_EVENTS[logIndex];

  return (
    <div className="telemetry-viewport">
      <div className="telemetry-canvas-wrap" ref={containerRef} title="Click to dispatch security probe">
        <canvas ref={canvasRef} className="telemetry-canvas" />
        <div className="telemetry-corner-hud">
          <span>MITIGATED: <strong>{blockedCount}</strong></span>
          <span>MESH: <strong>7_NODES</strong></span>
        </div>
      </div>

      <div className="telemetry-log-strip">
        <span className={`telemetry-log-tag tag-${activeLog.level}`}>
          {activeLog.tag}
        </span>
        <span className="telemetry-log-msg">{activeLog.msg}</span>
      </div>
    </div>
  );
}

