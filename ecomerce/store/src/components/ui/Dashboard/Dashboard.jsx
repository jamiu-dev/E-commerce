import React from 'react'
import styles from './Dashboard.module.css'
import Checkout from '../Checkout/Checkout'

function Dashboard() {
  return (
    <div className={styles.dashboard}>
        <h1>Dashboard</h1>
        <p>Welcome to your dashboard!</p>
        <Checkout />
    </div>
  )
}

export default Dashboard