import React, { useState } from 'react';

// Assuming 'styles' is defined elsewhere in your file or imported
const styles = {
    body: {
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#1a1a1a',
        color: '#ccc',
        minHeight: '100vh',
    },
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 40px',
        backgroundColor: '#242424',
        borderBottom: '1px solid #333',
    },
    navLeft: {
        display: 'flex',
        alignItems: 'center',
    },
    logoText: {
        color: '#0055ff',
        fontSize: '24px',
        fontWeight: 'bold',
        textDecoration: 'none',
        marginRight: '30px',
    },
    navLinks: {
        display: 'flex',
        gap: '20px',
    },
    navLink: {
        color: '#ccc',
        textDecoration: 'none',
        padding: '5px 0',
        transition: 'color 0.3s',
        position: 'relative',
    },
    navLinkActive: {
        color: 'white',
        fontWeight: 'bold',
    },
    navLinkAfter: {
        content: '""',
        position: 'absolute',
        bottom: '-5px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'calc(100% + 10px)',
        height: '3px',
        backgroundColor: '#0055ff',
    },
    searchContainer: {
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#333',
        borderRadius: '8px',
        padding: '5px 10px',
        flexGrow: 0.5,
        maxWidth: '400px',
    },
    searchIcon: {
        color: '#999',
        marginRight: '10px',
    },
    searchInput: {
        border: 'none',
        backgroundColor: 'transparent',
        color: 'white',
        padding: '5px',
        outline: 'none',
        width: '100%',
    },
    navRight: {
        display: 'flex',
        gap: '15px',
    },
    btn: {
        padding: '10px 20px',
        borderRadius: '20px',
        textDecoration: 'none',
        fontWeight: 'bold',
        cursor: 'pointer',
        textAlign: 'center',
        transition: 'background-color 0.3s',
    },
    btnPrimary: {
        backgroundColor: '#0055ff',
        color: 'white',
        border: 'none',
    },
    btnSecondary: {
        backgroundColor: 'transparent',
        color: '#ccc',
        border: '1px solid #444',
    },
    mainContainer: {
        display: 'flex',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px 0',
    },
    content: {
        flexGrow: 1,
        marginRight: '20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
    },
    contentImg: {
        width: '100%',
        height: 'auto',
        maxWidth: '800px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)',
    },
    actionSidebar: {
        width: '80px',
        minWidth: '80px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
        padding: '20px 0',
    },
    profileFollowGroup: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '10px',
    },
    profilePicContainer: {
        position: 'relative',
        width: '50px',
        height: '50px',
        marginBottom: '5px',
    },
    profilePic: {
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        objectFit: 'cover',
        border: '2px solid #0055ff',
    },
    addFollowIcon: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#0055ff',
        color: 'white',
        borderRadius: '50%',
        width: '18px',
        height: '18px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '10px',
        border: '2px solid #1a1a1a',
    },
    actionItem: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textDecoration: 'none',
        color: '#ccc',
        transition: 'color 0.3s',
    },
    actionCircle: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#333',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '18px',
        marginBottom: '5px',
    },
    appreciatedCircle: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#0055ff',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '18px',
        marginBottom: '5px',
        lineHeight: 1,
        paddingTop: '3px',
    },
    actionItemSpan: {
        fontSize: '12px',
        textAlign: 'center',
    },
    // ProjectHeader Styles
    topHeader: {
        maxWidth: '800px',
        margin: '20px auto 0 auto',
        padding: '0 20px',
    },
    likeButtonContainer: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '10px',
    },
    likeButton: {
        border: 'none',
        borderRadius: '20px',
        padding: '10px 15px',
        marginRight: '10px',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'background-color 0.3s, color 0.3s',
    },
    likeCount: {
        fontSize: '18px',
        fontWeight: 'bold',
        color: 'white',
    },
    projectTitleHeader: {
        fontSize: '32px',
        color: 'white',
        marginBottom: '10px',
    },
    projectStatsHeader: {
        color: '#999',
        fontSize: '14px',
        marginBottom: '5px',
    },
    publishedDateHeader: {
        color: '#999',
        fontSize: '14px',
    },
    // AuthorSection Styles
    authorSection: {
        maxWidth: '800px',
        margin: '20px auto',
        padding: '10px 20px',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#242424',
        borderRadius: '8px',
        border: '1px solid #333',
    },
    authorProfilePic: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        objectFit: 'cover',
        marginRight: '15px',
    },
    authorInfo: {
        flexGrow: 1,
    },
    authorName: {
        color: 'white',
        fontWeight: 'bold',
        margin: 0,
    },
    followButton: {
        backgroundColor: '#0055ff',
        color: 'white',
        border: 'none',
        padding: '8px 15px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontWeight: 'bold',
    },
    // DetailsSidebar styles
    card: {
        backgroundColor: '#242424',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #333',
        marginBottom: '20px',
    },
    mainContent: {
        width: '300px',
        minWidth: '300px',
    },
    ownerSection: {
        textAlign: 'center',
        paddingTop: '30px',
    },
    sectionTitle: {
        color: '#999',
        fontSize: '12px',
        textTransform: 'uppercase',
        marginBottom: '15px',
        borderBottom: '1px solid #333',
        paddingBottom: '5px',
    },
    profileInfo: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '20px',
        textAlign: 'left',
    },
    profileDetails: {
        marginLeft: '15px',
    },
    profileName: {
        color: 'white',
        fontWeight: 'bold',
        margin: 0,
    },
    profileLocation: {
        color: '#999',
        fontSize: '12px',
        margin: 0,
    },
    btnDetail: {
        width: '100%',
        padding: '10px 0',
        borderRadius: '20px',
        fontWeight: 'bold',
        cursor: 'pointer',
        marginBottom: '10px',
    },
    btnFollowDetail: {
        backgroundColor: '#0055ff',
        color: 'white',
        border: 'none',
    },
    btnHireDetail: {
        backgroundColor: 'transparent',
        color: '#ccc',
        border: '1px solid #444',
    },
    projectInfoSection: {
        // styles already defined for card
    },
    projectTitleDetail: {
        color: 'white',
        fontSize: '20px',
        marginTop: 0,
    },
    projectStats: {
        color: '#999',
        fontSize: '14px',
        marginBottom: '5px',
    },
    publishedDate: {
        color: '#999',
        fontSize: '14px',
    },
    toolsSection: {
        // styles already defined for card
    },
    toolsList: {
        color: 'white',
        marginBottom: '30px',
    },
    creativeFieldTag: {
        display: 'inline-block',
        backgroundColor: '#333',
        color: '#0055ff',
        padding: '5px 10px',
        borderRadius: '5px',
        marginRight: '10px',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    tag: {
        display: 'inline-block',
        backgroundColor: '#1a1a1a',
        color: '#999',
        padding: '5px 10px',
        borderRadius: '20px',
        border: '1px solid #333',
        fontSize: '12px',
    },
    // Footer Styles
    footer: {
        backgroundColor: '#242424',
        padding: '40px 80px 20px 80px',
        borderTop: '1px solid #333',
        marginTop: '40px',
    },
    footerTop: {
        display: 'flex',
        justifyContent: 'space-between',
        maxWidth: '1200px',
        margin: '0 auto 30px auto',
    },
    footerH3: {
        color: 'white',
        fontSize: '16px',
        marginBottom: '15px',
    },
    footerUl: {
        listStyle: 'none',
        padding: 0,
        margin: 0,
    },
    footerLi: {
        marginBottom: '8px',
    },
    footerA: {
        color: '#999',
        textDecoration: 'none',
        fontSize: '14px',
    },
    footerBottom: {
        maxWidth: '1200px',
        margin: '0 auto',
        borderTop: '1px solid #333',
        paddingTop: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        color: '#999',
        fontSize: '12px',
    },
};

const Navbar = () => (
    <nav style={styles.navbar}>
        <div style={styles.navLeft}>
            <a href="#" style={styles.logoText}>Bēhance</a>
            <div style={styles.navLinks}>
                <a href="#" style={{ ...styles.navLink, ...styles.navLinkActive, position: 'relative' }}>
                    Explore
                    {}
                    <span style={styles.navLinkAfter}></span>
                </a>
                <a href="#" style={styles.navLink}>Jobs</a>
                <a href="#" style={styles.navLink}>Resources</a>
                <a href="#" style={styles.navLink}>Hire</a>
            </div>
        </div>
        <div style={styles.searchContainer}>
            <i className="fas fa-search" style={styles.searchIcon}></i>
            <input type="text" style={styles.searchInput} placeholder="Search..." />
        </div>
        <div style={styles.navRight}>
            <a href="#" style={{ ...styles.btn, ...styles.btnPrimary }}>Start Free Trial</a>
            <a href="#" style={{ ...styles.btn, ...styles.btnSecondary }}>Sign In</a>
        </div>
    </nav>
);


const ActionSidebar = () => {

    return (
        <div style={styles.actionSidebar}>
            <div style={styles.profileFollowGroup}>
                <div style={styles.profilePicContainer}>
                    {/* FIX 1: Changed src="hem.png" to src="/hem.png" */}
                    <img src="/hem.png" alt="Profile Picture" style={styles.profilePic} />
                    <div style={styles.addFollowIcon}><i className="fas fa-plus"></i></div>
                </div>
                <span style={styles.actionItemSpan}>Follow</span>
            </div>

            {[
                { icon: "fas fa-envelope", text: "Hire" },
                { icon: "fas fa-tools", text: "Tools" },
                { icon: "fas fa-folder", text: "Save" },
                { icon: "fas fa-upload", text: "Share" },
            ].map((item, index) => (
                <a key={index} href="#" style={styles.actionItem}>
                    <div style={styles.actionCircle}><i className={item.icon}></i></div>
                    <span style={styles.actionItemSpan}>{item.text}</span>
                </a>
            ))}

            <a href="#" style={styles.actionItem}>
                <div style={styles.appreciatedCircle}>
                    <i className="fas fa-thumbs-up"></i>
                    <span style={{ fontSize: '10px' }}>1</span>
                </div>
                <span style={styles.actionItemSpan}>Appreciated</span>
            </a>
        </div>
    );
};


const ProjectGallery = () => {
    // FIX 2: Changed all paths to be root-relative by adding '/'
    const images = [
        '/img1.png', '/img2.png', '/img3.png', '/img4.png', '/img5.png',
        '/img6.png', '/img7.png', '/img8.png', '/img9.png'
    ];

    return (
        <div style={styles.mainContainer}>
            <div style={styles.content}>
                {images.map((img, index) => (
                    // img variable now contains the correct path: /imgN.png
                    <img key={index} src={img} alt={`Project Image ${index + 1}`} style={styles.contentImg} />
                ))}
            </div>
            <ActionSidebar />
        </div>
    );
};


const ProjectHeader = ({ likes, views, comments, date }) => {
    const [likeCount, setLikeCount] = useState(likes);
    const [isLiked, setIsLiked] = useState(false);

    const handleLike = () => {
        if (!isLiked) {
            setLikeCount(likeCount + 1);
        } else {
            setLikeCount(likeCount - 1);
        }
        setIsLiked(!isLiked);
    };

    return (
        <header style={styles.topHeader}>
            <div style={styles.likeButtonContainer}>
                <button
                    style={{
                        ...styles.likeButton,
                        backgroundColor: isLiked ? '#0055ff' : '#333',
                        color: isLiked ? 'white' : '#ccc',
                    }}
                    onClick={handleLike}
                >
                    <i className="fas fa-thumbs-up"></i>
                </button>
                <span style={styles.likeCount}>{likeCount}</span>
            </div>
            <h1 style={styles.projectTitleHeader}>mr Studios | Landing Page</h1>
            <p style={styles.projectStatsHeader}>
                <i className="fas fa-eye"></i> {views}
                &bull; <i className="fas fa-comment"></i> {comments}
            </p>
            <p style={styles.publishedDateHeader}>Published: {date}</p>
        </header>
    );
};


const AuthorSection = ({ authorName, authorPic }) => (
    <section style={styles.authorSection}>
        {/* The authorPic prop already contains the corrected path from App component */}
        <img src={authorPic} alt={authorName} style={styles.authorProfilePic} />
        <div style={styles.authorInfo}>
            <p style={styles.authorName}>{authorName}</p>
        </div>
        <button style={styles.followButton}>Follow</button>
    </section>
);

const DetailsSidebar = ({ project }) => {
    return (
        <div style={{ ...styles.mainContainer, padding: '40px 80px', maxWidth: 'unset', justifyContent: 'center' }}>
            <div style={styles.mainContent}>
                <div>
                    {/* Owner Section */}
                    <div style={{ ...styles.ownerSection, ...styles.card }}>
                        <h4 style={styles.sectionTitle}>OWNER</h4>
                        <div style={styles.profileInfo}>
                            {/* The project.owner.pic prop already contains the corrected path from App component */}
                            <img src={project.owner.pic} alt={project.owner.name} style={styles.profilePic} />
                            <div style={styles.profileDetails}>
                                <p style={styles.profileName}>{project.owner.name}</p>
                                <p style={styles.profileLocation}>📍 {project.owner.location}</p>
                            </div>
                        </div>
                        <button style={{ ...styles.btnDetail, ...styles.btnFollowDetail }}>
                            <i className="fas fa-plus"></i> Follow
                        </button>
                        <button style={{ ...styles.btnDetail, ...styles.btnHireDetail }}>Hire</button>
                    </div>

                    {/* Project Info Section */}
                    <div style={{ ...styles.projectInfoSection, ...styles.card }}>
                        <h3 style={styles.projectTitleDetail}>{project.title}</h3>
                        <p style={styles.projectStats}>
                            <i className="fas fa-thumbs-up"></i> {project.stats.likes}
                            &bull; <i className="fas fa-eye"></i> {project.stats.views}
                            &bull; <i className="fas fa-comment"></i> {project.stats.comments}
                        </p>
                        <p style={styles.publishedDate}>Published: {project.date}</p>
                    </div>
                </div>

                {/* Tools/Tags Section */}
                <div style={{ ...styles.toolsSection, ...styles.card }}>
                    <h4 style={styles.sectionTitle}>TOOLS</h4>
                    <p style={styles.toolsList}>{project.tools.join(', ')}</p>

                    <h4 style={styles.sectionTitle}>CREATIVE FIELDS</h4>
                    {project.creativeFields.map((field, index) => (
                        <div key={index} style={styles.creativeFieldTag}>{field}</div>
                    ))}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '40px' }}>
                        {project.tags.map((tag, index) => (
                            <span key={index} style={styles.tag}>{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};


const Footer = () => (
    <footer style={styles.footer}>
        <div style={styles.footerTop}>
            <div><div style={{ color: '#0055ff', fontSize: '24px', fontWeight: 'bold' }}>Bēhance</div></div>
            {[
                { title: "Built For Creatives", links: ["Try Behance Pro", "Find Inspiration", "Get Hired"] },
                { title: "Find Talent", links: ["Post a Job", "Graphic Designers", "Photographers"] },
                { title: "Behance", links: ["About", "Adobe Portfolio", "Careers"] },
                { title: "Social", links: ["Instagram", "Twitter", "LinkedIn"] },
            ].map((section, index) => (
                <div key={index}>
                    <h3 style={styles.footerH3}>{section.title}</h3>
                    <ul style={styles.footerUl}>
                        {section.links.map((link, i) => (
                            <li key={i} style={styles.footerLi}><a href="#" style={styles.footerA}>{link}</a></li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
        <div style={styles.footerBottom}>
            <span>© 2025 Adobe Inc. All rights reserved.</span>
            <div>
                <a href="#" style={{ ...styles.footerA, color: '#999' }}>English</a> |
                <a href="#" style={{ ...styles.footerA, color: '#999' }}>TOU</a> |
                <a href="#" style={{ ...styles.footerA, color: '#999' }}>Privacy</a> |
                <a href="#" style={{ ...styles.footerA, color: '#999' }}>Cookie Preferences</a>
            </div>
        </div>
    </footer>
);


const App = () => {

    const projectData = {
        title: "mr Studios | Landing Page",
        date: "July 30th 2025",
        stats: {
            likes: 1,
            views: 43,
            comments: 0
        },
        owner: {
            name: "Hemanth",
            location: "Tamilnadu, India",
            // FIX 3: Changed "hem.png" to "/hem.png" for the data source
            pic: "/hem.png" 
        },
        tools: ["Figma", "Adobe Photoshop"],
        creativeFields: ["UI/UX", "Web Design"],
        tags: ["Web Design", "landing page", "Figma", "ui design", "Web", "UI/UX"]
    };

    return (
        <div style={styles.body}>
            <Navbar />
            <ProjectGallery /> {/* Includes the smaller ActionSidebar */}

            <ProjectHeader
                likes={projectData.stats.likes}
                views={projectData.stats.views}
                comments={projectData.stats.comments}
                date={projectData.date}
            />
            <AuthorSection
                authorName={projectData.owner.name}
                authorPic={projectData.owner.pic}
            />
            <DetailsSidebar project={projectData} />

            <Footer />
        </div>
    );
};

export default App;