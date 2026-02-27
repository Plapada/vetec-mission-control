'use client';

import { useState, useRef } from 'react';
import { User, Bot, GripVertical } from 'lucide-react';

interface Task {
    id: string;
    title: string;
    desc: string;
    priority: string;
}

type Board = Record<string, Task[]>;

const INITIAL_HUMAN: Board = {
    'A Fazer': [
        { id: 'h1', title: 'Aprovar folha de pagamento', desc: 'Prazo: 28/02', priority: 'red' },
        { id: 'h2', title: 'Negociar frete com TransLog', desc: 'Cotação R$ 4.200/mês', priority: 'orange' },
        { id: 'h3', title: 'Reunião com fornecedor ABS', desc: 'Amanhã 10:00', priority: 'blue' },
    ],
    'Em Progresso': [
        { id: 'h4', title: 'Análise de margem Q1', desc: 'Planilha 70% completa', priority: 'blue' },
        { id: 'h5', title: 'Cadastro novos SKUs verão', desc: 'Faltam 8 de 20', priority: 'orange' },
    ],
    'Concluído': [
        { id: 'h6', title: 'Contrato PetCenter renovado', desc: 'Fechado em +15% volume', priority: 'green' },
        { id: 'h7', title: 'Inventário físico armazém', desc: 'Divergência 0.3%', priority: 'green' },
    ],
};

const AI_TASKS: Board = {
    'Em Execução': [
        { id: 'a1', title: 'MiniMax: Recuperando 4 carrinhos', desc: 'WhatsApp automático ativo', priority: 'green' },
        { id: 'a2', title: 'Kimi: Gerando cotação VetMais', desc: 'Antimicrobianos kit personalizado', priority: 'blue' },
    ],
    'Concluído Hoje': [
        { id: 'a3', title: 'Categorizou 12 SKUs no Bling', desc: 'Coleção Verão 2026', priority: 'green' },
        { id: 'a4', title: 'Respondeu 23 tickets WhatsApp', desc: '94% resolução automática', priority: 'green' },
        { id: 'a5', title: 'Gerou alerta lote V2025-089', desc: 'Dipirona Vet — 22 dias p/ vencer', priority: 'red' },
        { id: 'a6', title: 'Enviou 3 cotações B2B', desc: 'Clínicas em Campinas', priority: 'blue' },
    ],
    'Agendado': [
        { id: 'a7', title: 'Sync ERP Bling', desc: 'Próximo: 18:00', priority: 'blue' },
        { id: 'a8', title: 'Report semanal de validades', desc: 'Sexta 08:00', priority: 'orange' },
    ],
};

const PRIORITY_COLOR: Record<string, string> = {
    red: 'var(--brand-danger)',
    orange: 'var(--brand-accent)',
    green: 'var(--brand-success)',
    blue: 'var(--brand-primary)',
};

export default function TasksPage() {
    const [activeTab, setActiveTab] = useState<'human' | 'ai'>('human');
    const [humanBoard, setHumanBoard] = useState<Board>(INITIAL_HUMAN);
    const [dropTarget, setDropTarget] = useState<string | null>(null);

    const dragItem = useRef<{ taskId: string; fromCol: string } | null>(null);

    const board = activeTab === 'human' ? humanBoard : AI_TASKS;
    const isDraggable = activeTab === 'human';

    function handleDragStart(taskId: string, fromCol: string) {
        dragItem.current = { taskId, fromCol };
    }

    function handleDragOver(e: React.DragEvent, colName: string) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDropTarget(colName);
    }

    function handleDragLeave() {
        setDropTarget(null);
    }

    function handleDrop(e: React.DragEvent, toCol: string) {
        e.preventDefault();
        setDropTarget(null);

        if (!dragItem.current) return;
        const { taskId, fromCol } = dragItem.current;
        if (fromCol === toCol) { dragItem.current = null; return; }

        setHumanBoard((prev) => {
            const next = { ...prev };
            // Remove from source
            const srcItems = [...(next[fromCol] || [])];
            const idx = srcItems.findIndex((t) => t.id === taskId);
            if (idx === -1) return prev;
            const [moved] = srcItems.splice(idx, 1);
            next[fromCol] = srcItems;
            // Add to destination
            next[toCol] = [...(next[toCol] || []), moved];
            return next;
        });

        dragItem.current = null;
    }

    function handleDragEnd() {
        dragItem.current = null;
        setDropTarget(null);
    }

    return (
        <>
            <div className="page-header">
                <h1>✅ Operações & Tarefas</h1>
                <p>Kanban de atividades — Humano e IA</p>
            </div>

            <div className="tabs">
                <button className={`tab ${activeTab === 'human' ? 'active' : ''}`} onClick={() => setActiveTab('human')}>
                    <User size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                    Humano
                </button>
                <button className={`tab ${activeTab === 'ai' ? 'active' : ''}`} onClick={() => setActiveTab('ai')}>
                    <Bot size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} />
                    Agentes IA
                </button>
            </div>

            <div className="kanban-board">
                {Object.entries(board).map(([column, items]) => (
                    <div
                        key={column}
                        className={`kanban-column ${dropTarget === column ? 'kanban-column-drop-target' : ''}`}
                        onDragOver={isDraggable ? (e) => handleDragOver(e, column) : undefined}
                        onDragLeave={isDraggable ? handleDragLeave : undefined}
                        onDrop={isDraggable ? (e) => handleDrop(e, column) : undefined}
                    >
                        <div className="kanban-column-header">
                            <h3>{column}</h3>
                            <span className="count">{items.length}</span>
                        </div>
                        {items.map((task) => (
                            <div
                                key={task.id}
                                className="kanban-card"
                                draggable={isDraggable}
                                onDragStart={isDraggable ? () => handleDragStart(task.id, column) : undefined}
                                onDragEnd={isDraggable ? handleDragEnd : undefined}
                                style={{ cursor: isDraggable ? 'grab' : 'default' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                                    {isDraggable && (
                                        <GripVertical size={14} style={{ color: 'var(--text-muted)', flexShrink: 0 }} />
                                    )}
                                    <span style={{
                                        width: 6, height: 6, borderRadius: 3, flexShrink: 0,
                                        background: PRIORITY_COLOR[task.priority] || 'var(--brand-primary)',
                                    }} />
                                    <h4>{task.title}</h4>
                                </div>
                                <p style={{ paddingLeft: isDraggable ? 22 : 0 }}>{task.desc}</p>
                            </div>
                        ))}
                        {isDraggable && items.length === 0 && (
                            <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: 12 }}>
                                Arraste cards aqui
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </>
    );
}
