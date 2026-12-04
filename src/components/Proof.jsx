import React from 'react';
import CountUp from './CountUp';

export default function Proof() {
  return (
    <div className="proof" aria-label="MEAL experience at a glance">
      <div className="container proof-wrap">
        <p className="proof-kicker">Experience at a glance</p>
        <div className="proof-grid">
          <div className="proof-item">
            <small>Programme experience</small>
            <strong><CountUp value="8" /></strong>
            <span>Programme areas covered through MEAL frameworks, monitoring and performance reviews at Alkhidmat.</span>
          </div>
          <div className="proof-item">
            <small>Schools monitored</small>
            <strong><CountUp value="3,527" /></strong>
            <span>Public primary schools in the Punjab School Meal Programme during my District Coordinator role.</span>
          </div>
          <div className="proof-item">
            <small>Student beneficiaries</small>
            <strong><CountUp value="~449,000" /></strong>
            <span>Programme reach across Dera Ghazi Khan, Muzaffargarh and Rajanpur.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
