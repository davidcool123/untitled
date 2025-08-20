import { useState } from 'react';

function PortfolioCard({
                           name,
                           jobTitle,
                           description,
                           skills,
                           profileColor,
                           isOnline,
                           theme
                       }) {
    // State for hover effect
    const [isHovered, setIsHovered] = useState(false);

    // State for contact button clicked
    const [isContactClicked, setIsContactClicked] = useState(false);

    // Theme objects
    const themes = {
        light: {
            background: '#ffffff',
            text: '#333333',
            textSecondary: '#666666',
            border: '#e0e0e0',
            buttonBg: '#007bff',
            buttonText: '#ffffff'
        },
        dark: {
            background: '#2d2d2d',
            text: '#ffffff',
            textSecondary: '#b0b0b0',
            border: '#555555',
            buttonBg: '#4dabf7',
            buttonText: '#ffffff'
        }
    };

    // Select current theme
    const currentTheme = themes[theme] || themes.light;

    // Card styles
    const cardStyle = {
        width: '300px',
        padding: '24px',
        borderRadius: '12px',
        border: `1px solid ${currentTheme.border}`,
        backgroundColor: currentTheme.background,
        boxShadow: isHovered
            ? '0 8px 24px rgba(0,0,0,0.15)'
            : '0 2px 8px rgba(0,0,0,0.08)',
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    };

    // Profile picture styles
    const profileStyle = {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        backgroundColor: profileColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '36px',
        color: '#fff',
        fontWeight: 'bold',
        position: 'relative',
        marginBottom: '16px'
    };

    // Status indicator styles
    const statusStyle = {
        position: 'absolute',
        bottom: '5px',
        right: '5px',
        width: '16px',
        height: '16px',
        borderRadius: '50%',
        backgroundColor: isOnline ? '#28a745' : '#6c757d',
        border: '2px solid #fff'
    };

    // Name styles
    const nameStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        color: currentTheme.text,
        textAlign: 'center',
        margin: '0 0 4px 0'
    };

    // Job title styles
    const jobTitleStyle = {
        fontSize: '16px',
        color: currentTheme.textSecondary,
        textAlign: 'center',
        margin: '0 0 12px 0'
    };

    // Description styles
    const descriptionStyle = {
        fontSize: '14px',
        color: currentTheme.textSecondary,
        textAlign: 'center',
        lineHeight: 1.5,
        margin: '0 0 20px 0'
    };

    // Skills container styles
    const skillsContainerStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        justifyContent: 'center',
        marginBottom: '20px'
    };

    // Skill badge styles
    const skillBadgeStyle = {
        backgroundColor: currentTheme.border,
        color: currentTheme.text,
        padding: '4px 8px',
        borderRadius: '12px',
        fontSize: '13px',
        fontWeight: '500'
    };

    // Button styles
    const buttonStyle = {
        width: '100%',
        padding: '12px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: isContactClicked ? '#28a745' : currentTheme.buttonBg,
        color: currentTheme.buttonText,
        fontSize: '16px',
        fontWeight: 'bold',
        cursor: isContactClicked ? 'default' : 'pointer',
        transition: 'background 0.3s'
    };

    // Contact button handler
    const handleContactClick = () => {
        if (!isContactClicked) {
            setIsContactClicked(true);
            setTimeout(() => setIsContactClicked(false), 2000);
        }
    };

    return (
        <div
            style={cardStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Profile Picture with Online Status */}
            <div style={profileStyle}>
                {name.charAt(0).toUpperCase()}
                <div style={statusStyle}></div>
            </div>

            {/* Name and Job Title */}
            <h2 style={nameStyle}>{name}</h2>
            <p style={jobTitleStyle}>{jobTitle}</p>

            {/* Description */}
            <p style={descriptionStyle}>{description}</p>

            {/* Skills */}
            <div style={skillsContainerStyle}>
                {skills.map((skill, index) => (
                    <span key={index} style={skillBadgeStyle}>{skill}</span>
                ))}
            </div>

            {/* Contact Button */}
            <button
                style={buttonStyle}
                onClick={handleContactClick}
                disabled={isContactClicked}
            >
                {isContactClicked ? 'Message Sent!' : 'Contact Me'}
            </button>
        </div>
    );
}

// Demo App Component - Use this to test your PortfolioCard implementation
function App() {
    return (
        <div style={{
            padding: '40px',
            backgroundColor: '#f5f5f5',
            minHeight: '100vh',
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
            justifyContent: 'center'
        }}>
            <PortfolioCard
                name="Jane Doe"
                jobTitle="Frontend Developer"
                description="Passionate developer with 3 years of experience in React and JavaScript."
                skills={["React", "JavaScript", "CSS", "Node.js"]}
                profileColor="#4A90E2"
                isOnline={true}
                theme="light"
            />

            <PortfolioCard
                name="John Smith"
                jobTitle="UI/UX Designer"
                description="Creative designer focused on user-centered design and modern interfaces."
                skills={["Figma", "Adobe XD", "Prototyping", "User Research"]}
                profileColor="#E24A4A"
                isOnline={false}
                theme="dark"
            />
        </div>
    );
}

export default App;