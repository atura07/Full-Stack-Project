import React from 'react';
import '../../Css_for_all/SymptomChecker.css';

export default function SymptomChecker() {
  return (
    <div className="symptom-checker-container">
      <div style={{textAlign: 'center', padding: '50px'}}>
        <h1>Symptom Checker</h1>
        <p>Feature under maintenance. Please consult a doctor for symptom analysis.</p>
        <button onClick={() => window.history.back()} style={{padding: '10px 20px', fontSize: '16px'}}>Go Back</button>
      </div>
    </div>
  );
}
