'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
    Stethoscope,
    Clock,
    AlertTriangle,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Truck,
    FileWarning,
} from 'lucide-react';

interface VetItem {
    id: number;
    product_name: string;
    batch_code: string;
    quantity: number;
    expiry_date: string;
    category: string;
}

const LOGISTICS = [
    { client: 'Clínica VetSaúde', route: 'São Paulo → Campinas', status: 'Em trânsito', eta: '14:30 hoje', color: 'blue' },
    { client: 'PetCenter Atacado', route: 'São Paulo → Ribeirão', status: 'Saiu para entrega', eta: '16:00 hoje', color: 'green' },
    { client: 'Agropet Distribuidora', route: 'São Paulo → Sorocaba', status: 'Aguardando coleta', eta: 'Amanhã', color: 'orange' },
    { client: 'VetMais Clínica', route: 'São Paulo → Santos', status: 'Entregue', eta: '✓ 09:45', color: 'green' },
];

function daysUntil(dateStr: string): number {
    return Math.ceil((new Date(dateStr).getTime() - Date.now()) / 86400000);
}

export default function VetPage() {
    const [inventory, setInventory] = useState<VetItem[]>([]);

    useEffect(() => {
        supabase
            .from('vet_inventory')
            .select('*')
            .eq('status', 'active')
            .order('expiry_date', { ascending: true })
            .then(({ data }) => { if (data) setInventory(data); });

        // Real-time updates
        const channel = supabase
            .channel('vet-inventory')
            .on('postgres_changes', { event: '*', schema: 'public', table: 'vet_inventory' },
                () => {
                    supabase.from('vet_inventory').select('*').eq('status', 'active').order('expiry_date', { ascending: true })
                        .then(({ data }) => { if (data) setInventory(data); });
                }
            )
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, []);

    const criticalCount = inventory.filter(i => daysUntil(i.expiry_date) < 30).length;
    const warningCount = inventory.filter(i => { const d = daysUntil(i.expiry_date); return d >= 30 && d < 60; }).length;

    const STATS = [
        { label: 'Contratos B2B Ativos', value: '24', change: '+3 este mês', up: true, color: 'blue', icon: Stethoscope },
        { label: 'Volume Atacado', value: 'R$ 87.4k', change: '+12% vs mês anterior', up: true, color: 'green', icon: DollarSign },
        { label: 'Contas a Receber', value: 'R$ 32.1k', change: '5 pendentes', up: false, color: 'orange', icon: Clock },
        { label: 'Alertas Validade', value: String(criticalCount + warningCount), change: `${criticalCount} < 30 dias`, up: false, color: 'red', icon: AlertTriangle },
    ];

    return (
        <>
            <div className="page-header">
                <h1>💊 Vetec Distribution</h1>
                <p>Painel B2B: contratos, validade de lotes e logística</p>
            </div>

            <div className="stats-grid">
                {STATS.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className={`stat-card ${stat.color}`}>
                            <div className="stat-icon"><Icon size={22} /></div>
                            <div className="stat-label">{stat.label}</div>
                            <div className="stat-value">{stat.value}</div>
                            <div className={`stat-change ${stat.up ? 'up' : 'down'}`}>
                                {stat.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                                {stat.change}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="two-columns">
                {/* Shelf-Life Radar — from Supabase */}
                <div className="panel">
                    <div className="panel-header">
                        <h2><FileWarning size={16} /> Radar de Validade</h2>
                        <button className="btn btn-sm btn-danger">
                            <AlertTriangle size={12} />
                            Gerar Campanha Liquidação
                        </button>
                    </div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Produto</th>
                                <th>Lote</th>
                                <th>Qtd</th>
                                <th>Validade</th>
                                <th>Dias</th>
                            </tr>
                        </thead>
                        <tbody>
                            {inventory.map((item) => {
                                const days = daysUntil(item.expiry_date);
                                const status = days < 30 ? 'critical' : days < 60 ? 'warning' : 'active';
                                return (
                                    <tr key={item.id}>
                                        <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.product_name}</td>
                                        <td style={{ fontFamily: 'monospace', fontSize: '12px' }}>{item.batch_code}</td>
                                        <td>{item.quantity}</td>
                                        <td>{item.expiry_date}</td>
                                        <td>
                                            <span className={`status-badge ${status}`}>
                                                {status === 'critical' && <span className="pulse" />}
                                                {days}d
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            {inventory.length === 0 && (
                                <tr><td colSpan={5} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Carregando...</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Logistics */}
                <div className="panel">
                    <div className="panel-header">
                        <h2><Truck size={16} /> Logística</h2>
                    </div>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>Cliente</th>
                                <th>Rota</th>
                                <th>Status</th>
                                <th>ETA</th>
                            </tr>
                        </thead>
                        <tbody>
                            {LOGISTICS.map((l, i) => (
                                <tr key={i}>
                                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{l.client}</td>
                                    <td style={{ fontSize: '12px' }}>{l.route}</td>
                                    <td>
                                        <span className={`status-badge ${l.color === 'green' ? 'active' : l.color === 'blue' ? 'info' : 'warning'}`}>
                                            <span className="pulse" />
                                            {l.status}
                                        </span>
                                    </td>
                                    <td style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{l.eta}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
