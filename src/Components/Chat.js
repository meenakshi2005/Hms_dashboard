import React, { useState } from "react";
import "../assets/css/bootstrap.min.css";
import "../assets/css/style.css";
import { Link } from "react-router-dom";

export default function Chat() {
  const [messages, setMessages] = useState([
    { text: "Hii", sender: "You" },
    { text: "Hello!", sender: "Bot" },
    { text: "very good", sender: "You" },
    { text: "Welcome to the chat!", sender: "Bot" },
    { text: "How can I assist you today?", sender: "Bot" }, 
  ]);
  
  const [inputMessage, setInputMessage] = useState("");

  const sendMessage = () => {
    if (inputMessage.trim() !== "") {
      const newMessage = { text: inputMessage, sender: "You" };
      setMessages([...messages, newMessage]);
      setInputMessage("");

      setTimeout(() => {
        const botResponse = { text: "Hello! How can I help?", sender: "Bot" };
        setMessages((prevMessages) => [...prevMessages, botResponse]);
      }, 1000);
    }
  };
  return (
    <div class="page-wrapper">
      <div className="sidebar" id="sidebar">
        <div className="sidebar-inner slimscroll">
          <div className="sidebar-menu">
            <ul>
              <li>
                <Link to="/">
                  <i className="fa fa-home back-icon"></i>
                  <span>Back to Home</span>
                </Link>
              </li>
              <li className="menu-title">
                Chat Groups
                <a
                  href="#"
                  className="add-user-icon"
                  data-toggle="modal"
                  data-target="#add_group"
                >
                  <i className="fa fa-plus"></i>
                </a>
              </li>
              <li>
                <a href="chat.html">#General</a>
              </li>
              <li>
                <a href="chat.html">#Video Responsive Survey</a>
              </li>
              <li>
                <a href="chat.html">#500rs</a>
              </li>
              <li>
                <a href="chat.html">#warehouse</a>605
              </li>
              <li className="menu-title">
                Direct Chats
                <a
                  href="#"
                  className="add-user-icon"
                  data-toggle="modal"
                  data-target="#add_chat_user"
                >
                  <i className="fa fa-plus"></i>
                </a>
              </li>
              <li>
                <a href="chat.html">
                  <span className="chat-avatar-sm user-img">
                    <img
                      src="assets/img/user.jpg"
                      alt=""
                      className="rounded-circle"
                    />
                    <span className="status online"></span>
                  </span>
                  John Doe
                  <span className="badge badge-pill bg-danger float-right">
                    1
                  </span>
                </a>
              </li>
              <li>
                5
                <a href="chat.html">
                  <span className="chat-avatar-sm user-img">
                    <img
                      src="assets/img/user.jpg"
                      alt=""
                      className="rounded-circle"
                    />
                    <span className="status offline"></span>
                  </span>
                  Richard Miles
                  <span className="badge badge-pill bg-danger float-right">
                    18
                  </span>
                </a>
              </li>
              <li>
                <a href="chat.html">
                  <span className="chat-avatar-sm user-img">
                    <img
                      width="28"
                      height="28"
                      src="images/user.jpg"
                      className="rounded-circle m-r-5"
                      alt=""
                    />
                    <span className="status away"></span>
                  </span>
                  John Smith
                </a>
              </li>
              <li className="active">
                <a href="chat.html">
                  <span className="chat-avatar-sm user-img">
                    <img
                      src="assets/img/user.jpg"
                      alt=""
                      className="rounded-circle"
                    />
                    <span className="status online"></span>
                  </span>
                  Jennifer
                  <span className="badge badge-pill bg-danger float-right">
                    108
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div class="col-lg-10 message-view chat-view" >
        <div class="chat-window">
          <div className="fixed-header">
            <div className="navbar">
              <div className="user-details mr-auto">
                <div className="float-left user-img m-r-10">
                  <a href="profile.html" title="Jennifer Robinson">
                    <img
                      src="images/patient-thumb-02.jpg"
                      alt="User"
                      className="w-40 rounded-circle"
                    />
                    <span className="status online"></span>
                  </a>
                </div>
                <div className="user-info float-left">
                  <a href="profile.html">
                    <span className="font-bold">Jennifer Robinson</span>
                    {/* <i className="typing-text">Typing...</i> */}
                  </a>
                  <span className="last-seen">Last seen today at 7:50 AM</span>
                </div>
              </div>
              <div className="search-box">
                <div className="input-group input-group-sm">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search"
                  />
                  <span className="input-group-append">
                    <button className="btn" type="button">
                      <i className="fa fa-search"></i>
                    </button>
                  </span>
                </div>
              </div>
              <ul className="nav custom-menu">
                <li className="nav-item">
                  <a
                    href="#chat_sidebar"
                    className="nav-link task-chat profile-rightbar float-right"
                    id="task_chat"
                  >
                    <i className="fa fa-user"></i>
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="voice-call.html">
                    <i className="fa fa-phone"></i>
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="video-call.html">
                    <i className="fa fa-video-camera"></i>
                  </a>
                </li>
                <li className="nav-item dropdown dropdown-action">
                  <a
                    href="#"
                    className="nav-link dropdown-toggle"
                    data-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <i className="fa fa-cog"></i>
                  </a>
                  <div className="dropdown-menu dropdown-menu-right">
                    <a className="dropdown-item" href="javascript:void(0)">
                      Delete Conversations
                    </a>
                    <a className="dropdown-item" href="javascript:void(0)">
                      Settings
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <zzdiv className="chat-content-wrap">
              <div className="chat-wrap-inner">
                <div className="chat-box">
                <div className="chats">
                  {messages.map((msg, index) => (
                    <div key={index} className={`chat ${msg.sender === "You" ? "chat-right" : "chat-left"}`}>
                      <div className="chat-body">
                        <div className="chat-bubble">
                          <div className="chat-content">
                            <p><strong>{msg.sender}:</strong> {msg.text}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                </div>
              </div>
            </zzdiv>
          </div>
         

          <div className="chat-footer">
            <div className="message-bar">
              <div className="message-inner">
                {/* Attachment Icon */}
                <a
                  className="link attach-icon"
                  href="#"
                  data-toggle="modal"
                  data-target="#drag_files"
                >
                  <img src="images/attachment.png" alt="attachment" />
                </a>

                {/* Message Input Area */}
                <div className="message-area mt-14">
                <div className="input-group">
                    <textarea
                      className="form-control"
                      placeholder="Type message..."
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                    ></textarea>
                    <span className="input-group-append">
                      <button className="btn btn-primary" type="button" onClick={sendMessage}>
                        <i className="fa fa-send"></i>
                      </button>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
