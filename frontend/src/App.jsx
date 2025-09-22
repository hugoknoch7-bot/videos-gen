import React, { useState } from 'react'
import api from './api'

export default function App(){
  const [photo, setPhoto] = useState(null)
  const [script, setScript] = useState('')
  const [status, setStatus] = useState('')
  const [job, setJob] = useState(null)

  async function handleSubmit(e){
    e.preventDefault()
    if(!photo || !script) return alert('Envie foto e roteiro')
    setStatus('Enviando...')
    const form = new FormData()
    form.append('photo', photo)
    form.append('script', script)
    form.append('consent', 'true')

    try{
      const res = await api.post('/api/generate-video', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setJob(res.data.id || res.data.jobId)
      setStatus('Gerado! Job ID: ' + (res.data.id || res.data.jobId))
    }catch(err){
      console.error(err)
      setStatus('Erro: ' + (err?.response?.data?.error || err.message))
    }
  }

  return (
    <div style={{maxWidth:720, margin:'auto', padding:20}}>
      <h1>VideoGen — MVP</h1>
      <form onSubmit={handleSubmit}>
        <label>Foto (frente)</label><br/>
        <input type="file" accept="image/*" onChange={e=>setPhoto(e.target.files[0])} required /><br/><br/>

        <label>Roteiro (texto)</label><br/>
        <textarea rows={6} value={script} onChange={e=>setScript(e.target.value)} required />
        <br/><br/>

        <label><input type="checkbox" defaultChecked /> Eu autorizei o uso desta imagem para gerar conteúdo sintético</label>
        <br/><br/>

        <button type="submit">Gerar vídeo</button>
      </form>

      <p>{status}</p>

      {job && (
        <div>
          <p>Job ID: {job}</p>
          <p>Use o endpoint /api/job-status?jobId=... para checar status (veja README).</p>
        </div>
      )}
    </div>
  )
}
