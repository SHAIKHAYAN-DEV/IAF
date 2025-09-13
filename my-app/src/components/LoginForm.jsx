import React, { useState } from 'react';

const roles = [
  { label: 'Commander', value: 'commander' },
  { label: 'HR Manager', value: 'hr_manager' },
  { label: 'Medical Officer', value: 'medical_officer' },
  { label: 'Training Dept', value: 'training_dept' },
];

const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(roles[0].value);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Login simulated!');
    }, 1000);
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Username"
        className="px-4 py-3 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-base placeholder:text-gray-400 shadow-sm transition-all duration-200"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <div className="relative">
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-3 pr-10 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 text-base placeholder:text-gray-400 shadow-sm transition-all duration-200"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </div>
      <div className="flex gap-3 items-center justify-between flex-wrap mt-2">
        {roles.map((r) => (
          <label key={r.value} className="flex items-center gap-1 cursor-pointer text-white text-sm">
            <input
              type="radio"
              name="role"
              value={r.value}
              checked={role === r.value}
              onChange={() => setRole(r.value)}
              className="accent-white"
            />
            <span className="text-xs">{r.label}</span>
          </label>
        ))}
      </div>
      {error && <div className="text-red-300 text-sm">{error}</div>}
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-lg text-base transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none mt-4"
        disabled={loading}
      >
        {loading ? 'Logging in...' : 'Roles'}
      </button>
    </form>
  );
};

export default LoginForm;
