import React, { useState } from 'react'

function Home() {
    const[theme,setTheme]=useState(false);
    const buttonStyle={
        padding:'10px',
        backgroundColor:theme?'#c2a9a9ff':'#000000ff',
        color:theme?'white':'#ffffffff',
        cursor:'pointer',
        fontWeight:'bold'
    }
    const toggletheme=()=>{
        setTheme(!theme);
    }
    const themestate={
        backgroundColor:theme?'black':'white',
        color:theme?'white':'black',
        minHeight:'100vh',
        padding:'20px'
    }
    const bod={
        color:theme?'white':'black'
    }
  return (
    <div style={themestate}>
        <h2>You can toggle theme In this page</h2>
        <div>
            <button onClick={toggletheme} style={buttonStyle}>Switch to{theme?' Light':' Dark'}</button>
        </div>
        <br/>
        <hr/>
        <div style={bod}>
        <h2>You can see that toggling state</h2>
        <p style={{padding:'50px'}}>JavaScript allows code to run even when semicolons are not explicitly written because it uses a mechanism called Automatic Semicolon Insertion (ASI), which means the JavaScript engine automatically adds semicolons at appropriate places while interpreting the code, allowing statements to be separated correctly without the developer having to type semicolons manually; this is why your React code works perfectly fine even though you did not include semicolons after variable declarations, function definitions, or export statements, and it is also why many modern JavaScript and React projects intentionally omit semicolons for cleaner and more readable code, however it is still important to understand that ASI is not flawless and can introduce subtle bugs in rare situations such as when a return, break, or continue statement is followed by a line break before the returned value, which can cause JavaScript to insert a semicolon earlier than expected and change the program’s behavior, so the key best practice is not whether you use semicolons or not, but that you remain consistent throughout your project and understand how JavaScript parses your code to avoid edge-case errors.</p>
        </div>

    </div>
  )
}

export default Home;