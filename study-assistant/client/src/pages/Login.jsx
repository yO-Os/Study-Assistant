import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../context/ToastContext';
import "../Style/Login.css"


const Login = ({authenticat}) => {
    const [isSignup, setIsSignup] = useState(false);
    const { success, error } = useToast();
    const navigate = useNavigate();
    

    const handleSubmit = async (e) => { 
    e.preventDefault();
    
    if (!authenticat.userName || !authenticat.password || (isSignup && !authenticat.email)) {
        error("Please fill in all fields");
        return;
    }

    if (isSignup) {
        const result = await authenticat.signup(); 
        if (result.success) {
            success("Registration successful! Please check your email to verify your account.");
            setIsSignup(false);
        } else {
            error(result.error);
        }
    } else {
        const result = await authenticat.login();
        if (result.success) {
            success(`Welcome back, ${authenticat.userName}!`);
            navigate('/MainPage'); 
        } else {
            error(result.error); 
        }
    }
};

    return (
        <div className="auth-page">
        <div className="auth-container fade-in">
            <div className="auth-card">
                <h2 style={{ marginBottom: '1.5rem' }}>{isSignup ? 'Sign Up' : 'Welcome Back'}</h2>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <input
                            type="text"
                            placeholder="Username"
                            onChange={authenticat.handleUsername}
                        />
                    </div>
                    {isSignup && (
                        <div>
                            <input
                                type="email"
                                placeholder="Email"
                                onChange={authenticat.handleEmail}
                            />
                        </div>
                    )}
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            onChange={authenticat.handlePassword}
                        />
                    </div>
                    <button type="submit" className="btn-primary">
                        {isSignup ? 'Create Account' : 'Login'}
                    </button>
                </form>
                <div style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                    {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                    <span className="link" onClick={() => setIsSignup(!isSignup)}>
                        {isSignup ? 'Login' : 'Sign Up'}
                    </span>
                </div>
            </div>
            
            </div>
        </div>
    );
};

export default Login;
