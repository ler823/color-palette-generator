import { useState } from "react";
import { LockIcon, UnlockIcon } from "lucide-react";

function ColorCard({ color, locked, onToggleLock }) {
  return (
    <div className="card" style={{ backgroundColor: `#${color}` }}>
      {color}
      <button className="lock-icon" onClick={onToggleLock}>
        {locked ? <LockIcon size={24} /> : <UnlockIcon size={24} />}
      </button>
    </div>
  );
}

export default ColorCard;
