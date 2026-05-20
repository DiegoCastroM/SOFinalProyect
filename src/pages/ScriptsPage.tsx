import { useState } from 'react'
import { useScripts } from '../hooks/useScripts'
import type { Script } from '../types'

type ScriptTemplate = {
  name: string
  description: string
  content: string
}

const TEMPLATES: ScriptTemplate[] = [
  {
    name: 'Job básico',
    description: 'Script mínimo para enviar un job',
    content: `#!/bin/bash
#SBATCH --job-name=mi_job
#SBATCH --output=resultado_%j.out
#SBATCH --error=error_%j.err
#SBATCH --ntasks=1
#SBATCH --mem=4G
#SBATCH --time=01:00:00

echo "Iniciando job $SLURM_JOB_ID"
# tu comando aquí`
  },
  {
    name: 'Job paralelo',
    description: 'Job con múltiples núcleos en un nodo',
    content: `#!/bin/bash
#SBATCH --job-name=job_paralelo
#SBATCH --output=resultado_%j.out
#SBATCH --error=error_%j.err
#SBATCH --ntasks=8
#SBATCH --mem=32G
#SBATCH --time=04:00:00
#SBATCH --partition=compute

module load python/3.11
python mi_script_paralelo.py`
  },
  {
    name: 'Job Python ML',
    description: 'Entrenamiento de modelo con alta memoria',
    content: `#!/bin/bash
#SBATCH --job-name=ml_train
#SBATCH --output=resultado_%j.out
#SBATCH --error=error_%j.err
#SBATCH --ntasks=16
#SBATCH --mem=64G
#SBATCH --time=08:00:00
#SBATCH --partition=highmem

module load python/3.11
pip install -q -r requirements.txt
python train.py --epochs 50 --batch-size 32`
  },
  {
    name: 'Array de jobs',
    description: 'Ejecutar el mismo script N veces en paralelo',
    content: `#!/bin/bash
#SBATCH --job-name=job_array
#SBATCH --output=resultado_%A_%a.out
#SBATCH --error=error_%A_%a.err
#SBATCH --ntasks=4
#SBATCH --mem=16G
#SBATCH --time=02:00:00
#SBATCH --array=1-10

echo "Tarea $SLURM_ARRAY_TASK_ID de $SLURM_ARRAY_TASK_COUNT"
python procesar.py --id $SLURM_ARRAY_TASK_ID`
  }
]

function ScriptsPage() {
  const { scripts, loading, error, saveScript, deleteScript } = useScripts()
  const [activeScript, setActiveScript] = useState<Script | null>(null)
  const [editorContent, setEditorContent] = useState('')
  const [scriptName, setScriptName] = useState('')
  const [isNew, setIsNew] = useState(false)

  function handleSelectScript(script: Script) {
    setActiveScript(script)
    setEditorContent(script.content)
    setScriptName(script.name)
    setIsNew(false)
  }

  function handleNewScript() {
    setActiveScript(null)
    setEditorContent('')
    setScriptName('')
    setIsNew(true)
  }

  function handleLoadTemplate(template: ScriptTemplate) {
    setEditorContent(template.content)
    setScriptName(template.name)
    setIsNew(true)
    setActiveScript(null)
  }

  async function handleSave() {
    if (!scriptName.trim()) return
    await saveScript({
      id: activeScript?.id ?? null,
      name: scriptName,
      content: editorContent
    })
    setIsNew(false)
  }

  async function handleDelete(id: string) {
    await deleteScript(id)
    if (activeScript?.id === id) {
      setActiveScript(null)
      setEditorContent('')
      setScriptName('')
    }
  }

  if (error) return <p className="error-msg">Error al cargar scripts: {error}</p>

  return (
    <div className="content">

      {/* HEADER */}
      <div className="section-header">
        <h2 className="section-title">Scripts</h2>
        <button className="new-job-btn" onClick={handleNewScript}>
          <i className="fa-solid fa-plus" /> Nuevo script
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '16px', alignItems: 'start' }}>

        {/* PANEL IZQUIERDO */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

          {/* SCRIPTS GUARDADOS */}
          <div className="chart-card">
            <div className="chart-title">Mis scripts</div>
            {loading ? (
              <p>Cargando...</p>
            ) : scripts.length === 0 ? (
              <p className="empty-msg">No tienes scripts guardados.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {scripts.map(script => (
                  <div
                    key={script.id}
                    className={`queue-item ${activeScript?.id === script.id ? 'active-filter' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSelectScript(script)}
                  >
                    <div className="queue-info">
                      <div className="queue-job-name">{script.name}</div>
                      <div>{script.updatedAt ? script.updatedAt.toLocaleString() : 'Sin fecha de actualización'}</div>
                    </div>
                    <button
                      className="act-btn danger"
                      onClick={e => { e.stopPropagation(); handleDelete(script.id) }}
                      title="Eliminar"
                    >
                      <i className="fa-solid fa-trash" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* TEMPLATES */}
          <div className="chart-card">
            <div className="chart-title">Plantillas</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {TEMPLATES.map(t => (
                <div
                  key={t.name}
                  className="queue-item"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleLoadTemplate(t)}
                >
                  <div className="queue-info">
                    <div className="queue-job-name">{t.name}</div>
                    <div className="queue-meta">{t.description}</div>
                  </div>
                  <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text3)', fontSize: '12px' }} />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* EDITOR */}
        <div className="chart-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {!activeScript && !isNew ? (
            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text3)' }}>
              <i className="fa-solid fa-file-code" style={{ fontSize: '32px', marginBottom: '12px', display: 'block' }} />
              <p>Selecciona un script o crea uno nuevo</p>
            </div>
          ) : (
            <>
              {/* NOMBRE */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <input
                  className="form-input"
                  type="text"
                  placeholder="Nombre del script..."
                  value={scriptName}
                  onChange={e => setScriptName(e.target.value)}
                  style={{ flex: 1 }}
                />
                <button className="new-job-btn" onClick={handleSave}>
                  <i className="fa-solid fa-floppy-disk" /> Guardar
                </button>
              </div>

              {/* EDITOR DE TEXTO */}
              <textarea
                className="form-textarea"
                value={editorContent}
                onChange={e => setEditorContent(e.target.value)}
                spellCheck={false}
                style={{
                  minHeight: '420px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  lineHeight: '1.6',
                  resize: 'vertical'
                }}
              />

              {/* FOOTER DEL EDITOR */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
                  {editorContent.split('\n').length} líneas · {editorContent.length} caracteres
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text3)', fontFamily: 'var(--font-mono)' }}>
                  bash · SBATCH
                </span>
              </div>
            </>
          )}
        </div>

      </div>
    </div>
  )
}

export default ScriptsPage