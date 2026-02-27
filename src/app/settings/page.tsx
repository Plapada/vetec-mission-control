'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Bot, Save, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
    const [minimaxPrompt, setMinimaxPrompt] = useState('');
    const [kimiPrompt, setKimiPrompt] = useState('');
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        supabase
            .from('bot_config')
            .select('model_name, system_prompt')
            .then(({ data }) => {
                if (data) {
                    const mm = data.find((d) => d.model_name === 'minimax-2.5');
                    const ki = data.find((d) => d.model_name === 'kimi-k2.5');
                    if (mm) setMinimaxPrompt(mm.system_prompt);
                    if (ki) setKimiPrompt(ki.system_prompt);
                }
                setLoading(false);
            });
    }, []);

    const handleSave = async () => {
        await Promise.all([
            supabase.from('bot_config').update({ system_prompt: minimaxPrompt, updated_at: new Date().toISOString() }).eq('model_name', 'minimax-2.5'),
            supabase.from('bot_config').update({ system_prompt: kimiPrompt, updated_at: new Date().toISOString() }).eq('model_name', 'kimi-k2.5'),
        ]);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    if (loading) {
        return (
            <>
                <div className="page-header">
                    <h1>⚙️ Settings</h1>
                    <p>Carregando configurações...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="page-header">
                <h1>⚙️ Settings</h1>
                <p>Configure os prompts e personalidades dos agentes IA — salva direto no Supabase</p>
            </div>

            <div className="two-columns">
                <div className="panel">
                    <div className="panel-header">
                        <h2 style={{ color: 'var(--brand-accent)' }}>
                            <Bot size={16} /> MiniMax 2.5
                        </h2>
                        <span className="status-badge warning">
                            <span className="pulse" />
                            Retail B2C
                        </span>
                    </div>
                    <div className="form-group">
                        <label>System Prompt — Vendas & Atendimento</label>
                        <textarea
                            value={minimaxPrompt}
                            onChange={(e) => setMinimaxPrompt(e.target.value)}
                            onBlur={handleSave}
                        />
                    </div>
                </div>

                <div className="panel">
                    <div className="panel-header">
                        <h2 style={{ color: 'var(--brand-primary)' }}>
                            <Bot size={16} /> Kimi k2.5
                        </h2>
                        <span className="status-badge info">
                            <span className="pulse" />
                            Wholesale B2B
                        </span>
                    </div>
                    <div className="form-group">
                        <label>System Prompt — Distribuição Veterinária</label>
                        <textarea
                            value={kimiPrompt}
                            onChange={(e) => setKimiPrompt(e.target.value)}
                            onBlur={handleSave}
                        />
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
                {saved && (
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--brand-success)', fontSize: 13 }}>
                        <CheckCircle size={14} /> Salvo no Supabase ✓
                    </span>
                )}
                <button className="btn btn-primary" onClick={handleSave}>
                    <Save size={16} /> Salvar Prompts
                </button>
            </div>
        </>
    );
}
