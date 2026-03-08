
async function loadUser(){

    const username = document.getElementById("userInput").value;

    if(!username){
        alert("Enter a username");
        return;
    }

    // Convert username -> userId
    const userRes = await fetch("https://users.roblox.com/v1/usernames/users",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            usernames:[username],
            excludeBannedUsers:true
        })
    });

    const userData = await userRes.json();

    if(!userData.data || userData.data.length === 0){
        alert("User not found");
        return;
    }

    const userId = userData.data[0].id;

    document.getElementById("username").innerText = username;

    // Followers
    const followerRes = await fetch(`https://friends.roblox.com/v1/users/${userId}/followers/count`);
    const followerData = await followerRes.json();

    document.getElementById("followers").innerText = "Followers: " + followerData.count;

    // Avatar
    const avatarRes = await fetch(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userId}&size=420x420&format=Png&isCircular=false`);
    const avatarData = await avatarRes.json();

    const avatarUrl = avatarData.data[0].imageUrl;

    document.getElementById("avatar").src = avatarUrl;
}
