
const InstaVibeJSON = JSON.stringify({ "username": "Username", "password": "Password", "Search_users_or_content": "Searchusersandcontent", "Title": "TitleInput", "Text": "TextInput"});

const searchTerm = document.getElementById("Social Network website!")


const SignUpButton = document.getElementById("SignUpButton"); 
const ContentSearchButton = document.getElementById("ContentSearchButton"); 

const UnfollowButton = document.getElementById("UnfollowButton"); 

const FollowingButton = document.getElementById("FollowingButton");
const LoginButton = document.getElementById("LoginButton");


const SearchUserButton = document.getElementById("SearchUserButton");
const PostPhotoButton = document.getElementById("PostPhotoButton");
const UserButton = document.getElementById("UserButton");

const LogoutButton1 = document.getElementById("LogoutButton1");
const ContentButton1 = document.getElementById("ContentButton1");
const LogoutButton = document.getElementById("LogoutButton");
const LoginSearchButton = document.getElementById("LoginSearchButton");


SignUpButton.addEventListener("click", test5); 
ContentSearchButton.addEventListener("click", test);

UnfollowButton.addEventListener("click", test2); 

FollowingButton.addEventListener("click", test3); 



SearchUserButton.addEventListener("click", test1); 
LoginButton.addEventListener("click", test6); 

ContentButton1.addEventListener("click", test9); 
LogoutButton.addEventListener("click", test10); 


async function test() {
    try{
        const response = await fetch(`/M00863760/contents/search?q=${searchTerm}`, {
            
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        });

        if (response.ok) {
            let responseData = await response.json();
            console.log(responseData);
        }
        else {
            console.log("HTTP error:" + response.status);
        }
    }
        
        catch(error){
          console.log("No" + error);
           }
    }



async function test1() {


    try{
        const response = await fetch(`/M00863760/users/search?q=${searchTerm}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            
        });
        if (response.ok) {
            let responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }

      
    }
        
    catch(error){
        console.log("No user given" + error);
        }
}

async function test2() {


    try{
        const response = await fetch(`/M00863760/follow`, {
           
            method: 'DELETE',
           
            headers: {
                'Content-Type': 'application/json'
            },
            body: InstaVibeJSON 
        });
        if (response.ok) {
            let responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }

        
        }
        catch(error){
            console.log("No follow deleted/detected" + error);
            
        }
}


async function test3() {
    const Username = document.querySelector("#UsernameInput").value;
    const Password = document.querySelector("#PasswordInput").value;
    const Searchusersandcontent = document.querySelector("#Search_users_or_contentInput").value;
    const TitleInput = document.querySelector("#TitleInput").value;
    const TextInput = document.querySelector("#TextInput").value;
    
    const InstaVibeJSON = JSON.stringify({username: Username, password: Password, Search_users_or_content: Searchusersandcontent, Title: TitleInput, Text: TextInput });

    try{
        const response = await fetch(`/M00863760/follow`, {
       
           method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: InstaVibeJSON
        });
        if (response.ok) {
            
            const responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }
        
        }
        catch(error){
            console.log("Error correct" + error);
        }
}



async function test5() {
    const Username = document.querySelector("#UsernameInput").value;
    const Password = document.querySelector("#PasswordInput").value;
    const Searchusersandcontent = document.querySelector("#Search_users_or_contentInput").value;
    const TitleInput = document.querySelector("#TitleInput").value;
    const TextInput = document.querySelector("#TextInput").value;
    
    const InstaVibeJSON = JSON.stringify({username: Username, password: Password, Search_users_or_content: Searchusersandcontent, Title: TitleInput, Text: TextInput  });

    try{
        const response = await fetch('/M00863760/users', {
          method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: InstaVibeJSON
        });
        if (response.ok) {
            
            const responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }
        
        }
        catch(error){
            console.log("Error correct" + error);
        }
}
        

async function test6() { 
    const Username = document.querySelector("#UsernameInput").value;
    const Password = document.querySelector("#PasswordInput").value;
    const Searchusersandcontent = document.querySelector("#Search_users_or_contentInput").value;
    const TitleInput = document.querySelector("#TitleInput").value;
    const TextInput = document.querySelector("#TextInput").value;

    const InstaVibeJSON = JSON.stringify({username: Username, password: Password, Search_users_or_content: Searchusersandcontent, Title: TitleInput, Text: TextInput });
    
    try{
        const response = await fetch('/M00863760/login', {
           method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: InstaVibeJSON
        });
        if (response.ok) {
           
            const responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }
        
        }
        catch(error){
            console.log("Error correct" + error);
       }
}


async function test9() {
    const Username = document.querySelector("#UsernameInput").value;
    const Password = document.querySelector("#PasswordInput").value;
    const Searchusersandcontent = document.querySelector("#Search_users_or_contentInput").value;
    const TitleInput = document.querySelector("#TitleInput").value;
    const TextInput = document.querySelector("#TextInput").value;

    const InstaVibeJSON = JSON.stringify({username: Username, password: Password, Search_users_or_content: Searchusersandcontent, Title: TitleInput, Text: TextInput });
    
    try{
        const response = await fetch('/M00863760/contents', {
     
           method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: InstaVibeJSON
        });
        if (response.ok) {
            
            const responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }
        
        }
        catch(error){
            console.log("Error correct" + error);
       }
}

async function test10() {
    

    try{
        const response = await fetch(`/M00863760/login`, {
            
            method: 'DELETE',
            
            headers: {
                'Content-Type': 'application/json'
            },
            body: InstaVibeJSON 
        });
        if (response.ok) {
            let responseData = await response.json();
            console.log(responseData);
        }
        else { 
            console.log("HTTP error:" + response.status)
        }

        
        }
        catch(error){
            console.log("No login deleted/detected" + error);
            
        }
}

