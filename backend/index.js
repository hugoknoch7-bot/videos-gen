require('dotenv').config()
const express = require('express')
const multer = require('multer')
const fs = require('fs')
const path = require('path')
const { createDidTalk } = require('./services/didService')

const upload = multer({ dest: path.join(__dirname, 'tmp') })
const app = express()
const PORT = process.env.PORT || 3333

app.post('/api/generate-video', upload.single('photo'), async (req, res) => {
  try{
    const { script } = req.body
    const file = req.file
    if(!script) return res.status(400).json({ error: 'Falta script' })
    if(!file) return res.status(400).json({ error: 'Falta foto' })

    // Stub: in production upload file to S3 and call provider API
    const photoUrl = 'https://example.com/temp/' + file.originalname

    const talk = await createDidTalk({ imageUrl: photoUrl, script })

    try{ fs.unlinkSync(file.path) }catch(e){}
    return res.json({ id: talk.id || talk.jobId, providerResponse: talk })
  }catch(err){
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

app.get('/api/job-status', async (req, res) => {
  const { jobId } = req.query
  if(!jobId) return res.status(400).json({ error: 'jobId required' })
  res.json({ jobId, status: 'pending (stub)' })
})

app.listen(PORT, ()=>console.log('Server running on', PORT))
