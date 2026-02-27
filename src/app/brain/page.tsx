'use client';

import { Brain, ShoppingBag, Stethoscope, Upload, FileText, Database } from 'lucide-react';

const B2C_FACTS = [
    { category: 'Dimensões', facts: ['Cabine: max 55x35x25cm (ANAC)', 'Despachada: max 158cm linear', 'Peso cabine: max 10kg'] },
    { category: 'Materiais', facts: ['Policarbonato: resistente, leve, premium', 'ABS: custo-benefício, boa resistência', 'Nylon balístico: flexível, ultra-resistente'] },
    { category: 'Litros/Tamanho', facts: ['18" = 32L (weekend)', '20" = 38L (cabine padrão)', '24" = 68L (média viagem)', '28" = 100L (viagem longa)'] },
];

const B2B_FACTS = [
    { category: 'Regulação', facts: ['MAPA: Registro obrigatório para medicamentos vet', 'ANVISA: Antimicrobianos com receita', 'Controle de lote e validade obrigatório'] },
    { category: 'Dosagens', facts: ['Dipirona Vet: 25mg/kg VO ou IM', 'Amoxicilina: 10-20mg/kg VO 12/12h', 'Meloxicam: 0.1mg/kg VO 24h'] },
    { category: 'Logística', facts: ['Temperatura controlada: 15-30°C', 'Prazo min. para venda: 6 meses antes do venc.', 'Devolução: 30 dias para defeito'] },
];

export default function BrainPage() {
    return (
        <>
            <div className="page-header">
                <h1>🧠 Corporate Brain</h1>
                <p>Base de conhecimento (RAG) que alimenta MiniMax e Kimi</p>
            </div>

            <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                <div className="stat-card orange">
                    <div className="stat-icon"><FileText size={22} /></div>
                    <div className="stat-label">Fatos B2C</div>
                    <div className="stat-value">148</div>
                    <div className="stat-change up">Malas & acessórios</div>
                </div>
                <div className="stat-card blue">
                    <div className="stat-icon"><Database size={22} /></div>
                    <div className="stat-label">Fatos B2B</div>
                    <div className="stat-value">234</div>
                    <div className="stat-change up">Medicamentos vet</div>
                </div>
                <div className="stat-card green">
                    <div className="stat-icon"><Brain size={22} /></div>
                    <div className="stat-label">Vetores Totais</div>
                    <div className="stat-value">382</div>
                    <div className="stat-change up">Supabase embeddings</div>
                </div>
            </div>

            <div className="two-columns">
                {/* B2C Section */}
                <div className="panel">
                    <div className="panel-header">
                        <h2><ShoppingBag size={16} /> Base B2C — Malas</h2>
                    </div>
                    {B2C_FACTS.map((group) => (
                        <div key={group.category} style={{ marginBottom: 16 }}>
                            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-accent)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
                                {group.category}
                            </div>
                            <ul style={{ listStyle: 'none' }}>
                                {group.facts.map((fact, i) => (
                                    <li key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '6px 0', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <span style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--brand-accent)', flexShrink: 0 }} />
                                        {fact}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* B2B Section */}
                <div className="panel">
                    <div className="panel-header">
                        <h2><Stethoscope size={16} /> Base B2B — Veterinário</h2>
                    </div>
                    {B2B_FACTS.map((group) => (
                        <div key={group.category} style={{ marginBottom: 16 }}>
                            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
                                {group.category}
                            </div>
                            <ul style={{ listStyle: 'none' }}>
                                {group.facts.map((fact, i) => (
                                    <li key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '6px 0', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 8 }}>
                                        <span style={{ width: 4, height: 4, borderRadius: 2, background: 'var(--brand-primary)', flexShrink: 0 }} />
                                        {fact}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Upload Zone */}
            <div className="panel">
                <div className="panel-header">
                    <h2><Upload size={16} /> Upload de Documentos</h2>
                </div>
                <div className="upload-zone">
                    <Upload size={40} className="upload-icon" style={{ opacity: 0.5 }} />
                    <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                        Arraste PDFs de fornecedores aqui
                    </div>
                    <div style={{ fontSize: 12 }}>
                        Bulas, inserts, tabelas de preço — serão vetorizados automaticamente no Supabase
                    </div>
                </div>
            </div>
        </>
    );
}
