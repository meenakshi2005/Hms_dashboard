import * as React from 'react';
import { useEffect } from 'react';
import "../assets/css/style.css";
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';

// import './default-style.css';
import '../App.css';
const Default = () => {
    return (<div className='control-pane'>
            <div className='control-section'>
                <div className='datetimepicker-control-section'>
                <DateTimePickerComponent id="datetimepicker" />
                </div>
            </div>
        </div>);
};
export default Default;