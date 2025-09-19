import React from 'react';
import { Tab, Nav } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const ChatSidebar = () => {
    return (
        <div className="col-lg-3 message-view chat-profile-view chat-sidebar" id="chat_sidebar">
            <div className="chat-window video-window">
                <div className="fixed-header">
                    <Tab.Container id="left-tabs-example" defaultActiveKey="profile_tab">
                        <Nav variant="tabs" className="nav-tabs-bottom">
                            <Nav.Item>
                                <Nav.Link eventKey="calls_tab">Calls</Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link eventKey="profile_tab">Profile</Nav.Link>
                            </Nav.Item>
                        </Nav>
                        <Tab.Content className="chat-contents">
                            <Tab.Pane eventKey="calls_tab" className="content-full">
                                <div className="chat-wrap-inner">
                                    <div className="chat-box">
                                        <div className="chats">
                                            <div className="chat chat-left">
                                                <div className="chat-avatar">
                                                    <a href="profile.html" className="avatar">
                                                        <img alt="Cristina Groves" src="assets/img/doctor-thumb-03.jpg" className="img-fluid rounded-circle" />
                                                    </a>
                                                </div>
                                                <div className="chat-body">
                                                    <div className="chat-bubble">
                                                        <div className="chat-content">
                                                            <span className="chat-user">You</span> <span className="chat-time">8:35 am</span>
                                                            <div className="call-details">
                                                                <i className="material-icons">phone_missed</i>
                                                                <div className="call-info">
                                                                    <div className="call-user-details">
                                                                        <span className="call-description">Jeffrey Warden missed the call</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            {/* Add more chat items here */}
                                            <div className="chat-line">
                                                <span className="chat-date">January 29th, 2015</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Tab.Pane>
                            <Tab.Pane eventKey="profile_tab" className="content-full show active">
                                <div className="display-table">
                                    <div className="table-row">
                                        <div className="table-body">
                                            <div className="table-content">
                                                <div className="chat-profile-img">
                                                    <div className="edit-profile-img">
                                                        <img src="assets/img/doctor-03.jpg" alt="" />
                                                        <span className="change-img">Change Image</span>
                                                    </div>
                                                    <h3 className="user-name m-t-10 mb-0">Cristina Groves</h3>
                                                    <small className="text-muted">Gynecologist</small>
                                                    <a href="edit-profile.html" className="btn btn-primary edit-btn"><i className="fa fa-pencil"></i></a>
                                                </div>
                                                <div className="chat-profile-info">
                                                    <ul className="user-det-list">
                                                        <li>
                                                            <span>Username:</span>
                                                            <span className="float-right text-muted">@cristina_groves</span>
                                                        </li>
                                                        <li>
                                                            <span>DOB:</span>
                                                            <span className="float-right text-muted">3rd March</span>
                                                        </li>
                                                        <li>
                                                            <span>Email:</span>
                                                            <span className="float-right text-muted">cristinagroves@example.com</span>
                                                        </li>
                                                        <li>
                                                            <span>Phone:</span>
                                                            <span className="float-right text-muted">770-889-6484</span>
                                                        </li>
                                                    </ul>
                                                </div>
                                                <div className="transfer-files">
                                                    <Nav variant="tabs" className="nav-tabs-solid nav-justified mb-0">
                                                        <Nav.Item>
                                                            <Nav.Link eventKey="all_files" className="active">All Files</Nav.Link>
                                                        </Nav.Item>
                                                        <Nav.Item>
                                                            <Nav.Link eventKey="my_files">My Files</Nav.Link>
                                                        </Nav.Item>
                                                    </Nav>
                                                    <Tab.Content>
                                                        <Tab.Pane eventKey="all_files" className="tab-pane show active">
                                                            <ul className="files-list">
                                                                <li>
                                                                    <div className="files-cont">
                                                                        <div className="file-type">
                                                                            <span className="files-icon"><i className="fa fa-file-pdf-o"></i></span>
                                                                        </div>
                                                                        <div className="files-info">
                                                                            <span className="file-name text-ellipsis">AHA Selfcare Mobile Application Test-Cases.xls</span>
                                                                            <span className="file-author"><a href="#">Loren Gatlin</a></span> <span className="file-date">May 31st at 6:53 PM</span>
                                                                        </div>
                                                                        <ul className="files-action">
                                                                            <li className="dropdown dropdown-action">
                                                                                <a href="#" className="dropdown-toggle" data-toggle="dropdown" aria-expanded="false"><i className="fa fa-ellipsis-h"></i></a>
                                                                                <div className="dropdown-menu">
                                                                                    <a className="dropdown-item" href="javascript:void(0)">Download</a>
                                                                                    <a className="dropdown-item" href="#" data-toggle="modal" data-target="#share_files">Share</a>
                                                                                </div>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </Tab.Pane>
                                                        <Tab.Pane eventKey="my_files">
                                                            <ul className="files-list">
                                                                <li>
                                                                    <div className="files-cont">
                                                                        <div className="file-type">
                                                                            <span className="files-icon"><i className="fa fa-file-pdf-o"></i></span>
                                                                        </div>
                                                                        <div className="files-info">
                                                                            <span className="file-name text-ellipsis">AHA Selfcare Mobile Application Test-Cases.xls</span>
                                                                            <span className="file-author"><a href="#">John Doe</a></span> <span className="file-date">May 31st at 6:53 PM</span>
                                                                        </div>
                                                                        <ul className="files-action">
                                                                            <li className="dropdown dropdown-action">
                                                                                <a href="#" className="dropdown-toggle" data-toggle="dropdown" aria-expanded="false"><i className="fa fa-ellipsis-h"></i></a>
                                                                                <div className="dropdown-menu">
                                                                                    <a className="dropdown-item" href="javascript:void(0)">Download</a>
                                                                                    <a className="dropdown-item" href="#" data-toggle="modal" data-target="#share_files">Share</a>
                                                                                </div>
                                                                            </li>
                                                                        </ul>
                                                                    </div>
                                                                </li>
                                                            </ul>
                                                        </Tab.Pane>
                                                    </Tab.Content>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Tab.Pane>
                        </Tab.Content>
                    </Tab.Container>
                </div>
            </div>
        </div>
    );
};

export default ChatSidebar;
