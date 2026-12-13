import React from 'react';
import {
  LoginTitle,
  InputField,
  LoginButton,
  LoginMainContainer,
} from '../assets/css/main';
import { UserRound, Sparkles } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [uname, setUname] = React.useState('');

  const onSubmit = (event?: React.FormEvent) => {
    event?.preventDefault();
    const username = uname.trim();
    if (!username) {
      toast.error('Username is required!');
      return;
    }
    localStorage.setItem('uname', JSON.stringify(username));
    sessionStorage.setItem('welcomeUser', username);
    setUname('');
    navigate('/category');
  };

  return (
    <LoginMainContainer>
      <div className="signup-layout">
        <section className="signup-intro">
          <div className="signup-eyebrow"><Sparkles size={15} aria-hidden="true" /> TRIVIAFERN · YOUR DAILY BRAIN BREAK</div>
          <h1>Welcome to<br /><span>TriviaFern.</span></h1>
          <p>Choose a username, pick a topic, and jump into a quick daily quiz. Your next favorite five minutes starts here.</p>
          <div className="signup-note"><span aria-hidden="true">✦</span> Curious minds welcome.</div>
        </section>
        <form className="signup-card" onSubmit={onSubmit}>
          <div className="signup-mark"><UserRound size={26} strokeWidth={1.8} aria-hidden="true" /></div>
          <div className="signup-card-kicker">LET’S GET STARTED</div>
          <LoginTitle>Create your player</LoginTitle>
          <p className="signup-card-copy">Choose a username to keep your quiz progress together.</p>
          <label className="signup-label" htmlFor="username">Your username</label>
          <InputField
            id="username"
            name="username"
            autoComplete="nickname"
            value={uname}
            onChange={(e) => setUname(e.target.value)}
            required
            maxLength={24}
            placeholder="e.g. curiousfox"
          />
          <LoginButton type="submit" disabled={!uname.trim()}>
            Start playing <span aria-hidden="true">→</span>
          </LoginButton>
          <div className="signup-footnote"><span aria-hidden="true">🔒</span> Just for this device. No password needed.</div>
        </form>
      </div>
    </LoginMainContainer>

  );
}
