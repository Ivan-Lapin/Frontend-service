import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function Rates() {
  const [rates, setRates] = useState(null)
  const [error, setError] = useState(null)
  
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:8889/api/current-rate', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setRates(res.data)
      } catch (err) {
        setError('Ошибка получения курса')
      }
    }
    fetchRates()
  }, [])

  if (error) return <p>{error}</p>
  if (!rates) return <p>Загрузка...</p>

  return (
    <div>
      <h2>Текущий курс валют</h2>
      <pre>{JSON.stringify(rates, null, 2)}</pre>
    </div>
  )
}
