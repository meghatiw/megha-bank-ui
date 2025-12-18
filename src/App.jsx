import { useState } from 'react'
import Logo from './logo.svg?url'

export default function App(){
  const [ref, setRef] = useState('')
  const [inst, setInst] = useState('INFY')
  const [qty, setQty] = useState('100')
  const [prc, setPrc] = useState('123.45')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)

  const callApi = async (type) => {
    setLoading(true)
    const lines = [`TYPE:${type}`]
    if (ref) lines.push(`REF:${ref}`)
    if (type !== 'CANCEL') {
      lines.push(`INST:${inst}`)
      lines.push(`QTY:${qty}`)
      lines.push(`PRC:${prc}`)
    }
    const body = lines.join('\n')
    try {
      const res = await fetch(`/api/trade/${type.toLowerCase()}`, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain' },
        body
      })
      const json = await res.json()
      const mt = res.headers.get('X-MT-RESPONSE')
      setResponse({ status: res.status, mt, json })
    } catch (err) {
      setResponse({ error: err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      <div className="container">
        <div className="panel-left">
          <div className="logo-wrap">
            <img src={Logo} alt="Megha Bank logo" />
            <div>
              <p className="brand-title">Megha</p>
              <p className="brand-sub">Bank — Middle Office</p>
            </div>
          </div>

          <h2>Quick Trade</h2>
          <p className="small-note">Send buy/sell/cancel MT-style messages to the backend. This is a PoC UI.</p>

          <div style={{ width: '100%' }}>
            <label className="small-note">Trade Reference</label>
            <input className="input" value={ref} onChange={e=>setRef(e.target.value)} placeholder="e.g. TR-1001" />
          </div>

          <div style={{ width: '100%', marginTop: 8 }}>
            <label className="small-note">Instrument</label>
            <input className="input" value={inst} onChange={e=>setInst(e.target.value)} />
          </div>

          <div style={{ display:'flex', gap:8, marginTop:8 }}>
            <div style={{ flex:1 }}>
              <label className="small-note">Qty</label>
              <input className="input" value={qty} onChange={e=>setQty(e.target.value)} />
            </div>
            <div style={{ width:120 }}>
              <label className="small-note">Price</label>
              <input className="input" value={prc} onChange={e=>setPrc(e.target.value)} />
            </div>
          </div>

          <div className="controls">
            <button className="btn" onClick={()=>callApi('BUY')} disabled={loading}>Buy</button>
            <button className="btn" onClick={()=>callApi('SELL')} disabled={loading}>Sell</button>
            <button className="btn secondary" onClick={()=>callApi('CANCEL')} disabled={loading}>Cancel</button>
          </div>

          <div className="footer">
            <div>H2 DB, in-memory (PoC)</div>
            <div style={{ marginTop:6 }}>MeghaBank — Demo UI</div>
          </div>
        </div>

        <div className="panel-right">
          <h2>Response</h2>
          <p className="small-note">MT response header and JSON payload from the backend will appear here.</p>

          <div className="response-area">
            {response ? (
              response.error ? <div style={{color:'crimson'}}>{response.error}</div> : (
                <div>
                  <div><strong>HTTP:</strong> {response.status}</div>
                  <div style={{ marginTop:8 }}><strong>MT Header:</strong></div>
                  <div style={{ background:'#fff', padding:8, borderRadius:8, marginTop:6 }}>{response.mt}</div>
                  <div style={{ marginTop:8 }}><strong>Body:</strong></div>
                  <pre style={{ marginTop:6 }}>{JSON.stringify(response.json, null, 2)}</pre>
                </div>
              )
            ) : <div className="small-note">No response yet — send a trade to see result.</div>}
          </div>
        </div>
      </div>
    </div>
  )
}
