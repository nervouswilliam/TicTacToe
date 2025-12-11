// // import React from 'react';

// // const ModeModal = ({ onSelectMode }) => {
// //     return (
// //         <div className="modal-overlay">
// //             <div className="modal-content">
// //                 <h2>Select Game Mode</h2>
// //                 <button 
// //                     className="mode-button"
// //                     onClick={() => onSelectMode('PVC')}
// //                 >
// //                     Player vs. Bot
// //                 </button>
// //                 <button 
// //                     className="mode-button"
// //                     onClick={() => onSelectMode('PVP_LOCAL')}
// //                 >
// //                     Player vs. Player (Local)
// //                 </button>
// //                 <button 
// //                     className="mode-button"
// //                     disabled
// //                 >
// //                     Player vs. Player (Online - Not Implemented)
// //                 </button>
// //                 <p className="note">
// //                     Online mode requires a server and is not functional in this code.
// //                 </p>
// //             </div>
// //         </div>
// //     );
// // };

// // export default ModeModal;

// // src/components/ModeModal.jsx
// import React from 'react';

// const ModeCard = ({ title, description, icon, onClick, disabled }) => {
//     const classes = ['mode-card'];
//     if (disabled) {
//         classes.push('disabled');
//     }

//     return (
//         <div 
//             className={classes.join(' ')}
//             onClick={!disabled ? onClick : null}
//         >
//             <div className="card-header">
//                 <span className="card-icon">{icon}</span>
//                 <span className="card-title">{title}</span>
//             </div>
//             <p className="card-description">{description}</p>
//         </div>
//     );
// };

// const ModeModal = ({ onSelectMode }) => {
//     return (
//         <div className="modal-overlay">
//             <div className="modal-content">
//                 <h2>Select Game Mode</h2>
                
//                 <div className="mode-selection-grid">
                    
//                     <ModeCard
//                         title="Player vs. Bot (PvC)"
//                         description="Play against a challenging AI opponent on this device. Perfect for practice."
//                         icon="🤖"
//                         onClick={() => onSelectMode('PVC')}
//                     />

//                     <ModeCard
//                         title="Local Multiplayer (PvP)"
//                         description="Two players take turns on the same device. Pass and play."
//                         icon="👥"
//                         onClick={() => onSelectMode('PVP_LOCAL')}
//                     />

//                     <ModeCard
//                         title="Online Multiplayer (PvP)"
//                         description="Share a link and play against a friend anywhere in the world."
//                         icon="🔗"
//                         onClick={() => onSelectMode('PVP_ONLINE')}
//                         disabled={true} // Keep disabled until you implement the Supabase integration
//                     />
//                 </div>

//                 <p className="note">
//                     Note: Online mode is currently disabled in this demo and under development.
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default ModeModal;

// src/components/ModeModal.jsx
import React from 'react';

const ModeCard = ({ title, description, icon, onClick, disabled }) => {
    const classes = ['mode-card'];
    if (disabled) {
        classes.push('disabled');
    }

    return (
        <div 
            className={classes.join(' ')}
            onClick={!disabled ? onClick : null}
            title={disabled ? "Online feature is currently unavailable." : title}
        >
            <div className="card-header">
                <span className="card-icon">{icon}</span>
                <span className="card-title">{title}</span>
            </div>
            <p className="card-description">{description}</p>
        </div>
    );
};

const ModeModal = ({ onSelectMode }) => {
    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>Select Game Mode</h2>
                
                <div className="mode-selection-grid">
                    
                    <ModeCard
                        title="Player vs. Bot (PvC)"
                        description="Play against a challenging AI opponent on this device. Perfect for practice."
                        icon="🤖"
                        onClick={() => onSelectMode('PVC')}
                    />

                    <ModeCard
                        title="Local Multiplayer (PvP)"
                        description="Two players take turns on the same device. Pass and play."
                        icon="👥"
                        onClick={() => onSelectMode('PVP_LOCAL')}
                    />

                    <ModeCard
                        title="Online Multiplayer (PvP)"
                        description="Share a link and play against a friend anywhere in the world."
                        icon="🔗"
                        // IMPORTANT: Set disabled={false} when Supabase is integrated
                        onClick={() => onSelectMode('PVP_ONLINE')}
                        disabled={true} 
                    />
                </div>

                <p className="note">
                    Note: Online mode is currently disabled until the Supabase integration is active.
                </p>
            </div>
        </div>
    );
};

export default ModeModal;