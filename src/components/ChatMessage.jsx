import RobotProfileImage from '../assets/robot.png';
import UserProfileImage from '../assets/user.png';
import './ChatMessage.css';

export function ChatMessage( { message, sender } ) {
  console.log(UserProfileImage);
  return (
  <div className={
    sender==='robot' 
      ? "chat-robot-message"
      : "chat-message-user"
    }>
      {sender === 'robot' && (
        <img src={RobotProfileImage} className="chat-message-profile"/>
      )}
      <div className="chat-message-text">
        {message}
      </div>
      {sender === 'user' && (
        <img src={UserProfileImage} className="chat-message-profile"/>
      )}
    </div>
  );
}