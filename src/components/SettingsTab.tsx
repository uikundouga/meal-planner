import { useState } from 'react';
import { storage } from '../utils/storage';

interface Props {
  apiKey: string;
  onSave: (key: string) => void;
}

export function SettingsTab({ apiKey, onSave }: Props) {
  const [input, setInput] = useState(apiKey);
  const [saved, setSaved] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const handleSave = () => {
    storage.saveApiKey(input.trim());
    onSave(input.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="tab-content">
      <div className="tab-header">
        <h2>設定</h2>
      </div>

      <div className="settings-section">
        <h3>Anthropic API キー</h3>
        <p className="settings-desc">
          AI献立提案機能にはAnthropicのAPIキーが必要です。<br />
          APIキーは端末のlocalStorageにのみ保存され、外部に送信されることはありません。
        </p>
        <div className="api-key-input">
          <input
            type={showKey ? 'text' : 'password'}
            placeholder="sk-ant-..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="toggle-visibility"
            onClick={() => setShowKey(!showKey)}
            aria-label={showKey ? '非表示' : '表示'}
          >
            {showKey ? '🙈' : '👁'}
          </button>
        </div>
        <button
          className={`btn-primary full-width ${saved ? 'saved' : ''}`}
          onClick={handleSave}
        >
          {saved ? '✓ 保存しました' : '保存する'}
        </button>
      </div>

      <div className="settings-section">
        <h3>このアプリについて</h3>
        <ul className="about-list">
          <li>2人分の献立管理に特化したWebアプリです</li>
          <li>データはすべてこの端末のlocalStorageに保存されます</li>
          <li>インターネット接続なしでも在庫管理・買い物リストが利用できます</li>
          <li>AI献立提案にはAnthropicのAPIキーと通信が必要です</li>
        </ul>
      </div>
    </div>
  );
}
