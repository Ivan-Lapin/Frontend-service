import React, { useState } from 'react'
import axios from 'axios'

export default function Login() {
  const [email, setEmail] = useState('user@email.ru')
  const [password, setPassword] = useState('user')
  const [message, setMessage] = useState('')
  
  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:8877/api/login', { email, password }, { headers: { 'Content-Type': 'application/json' } })
      localStorage.setItem('token', res.data.token)
      setMessage('Успешный вход')
    } catch (err) {
      setMessage('Ошибка входа')
    }
  }

  const handleRegister = async () => {
    try {
      await axios.post('http://localhost:8877/api/register', { email, password, name: 'User' })
      setMessage('Регистрация успешна, теперь войдите')
    } catch (err) {
      setMessage('Ошибка регистрации')
    }
  }

  return (
    <>
      <h2>Вход / Регистрация</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Пароль" type="password" value={password} onChange={e => setPassword(e.target.value)} />

      <button onClick={handleLogin}>Войти</button>
      <button onClick={handleRegister}>Зарегистрироваться</button>

      <p>{message}</p>
    </>
  )
}
