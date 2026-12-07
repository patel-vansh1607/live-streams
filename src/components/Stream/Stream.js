import React from 'react';
import styles from './Stream.module.css';
import Ticker from '../Ticker/Ticker';
import Navbar from '../Navbar/Navbar';
import BroadcastChannel from '../BroadcastStage/BroadcastStage';

const Stream = () => {
  return (
    <section className={styles.streamFrame}>
      <div className={styles.container}>
        <Ticker />
        <Navbar />
        <BroadcastChannel />
      </div>
    </section>
  );
};

export default Stream;