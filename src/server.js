const [,, username] = process.argv;
if(!username){
    console.error('Please provide a GitHub username as an argument.');
    process.exit(1);
}
async function fetchGithubActivity(user){
    const url = `https://api.github.com/users/${user}/events`;
    try{
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'node.js-cli-app'
            }
        });
        if(response.status===404){
            console.error(`ERROR: User ${user} not found.`);
            return;
        }
        if(!response.ok){
            console.error(`ERROR: Failed to fetch data for user ${user}. Status: ${response.status}`);
            return;
        }
        const events = await response.json();
        if(events.length === 0){
            console.log(`No recent activity found for user ${user}.`);
            return;
        }
        console.log(`\nRecent activity for user ${user}:`);
        console.log('='.repeat(20));
        events.slice(0, 10).forEach(event=>{
            const repoName = event.repo.name;
            switch(event.type){
                case 'PushEvent':
                    const commitCount = event.payload.size || (event.payload.commits ? event.payload.commits.length : null) || 1;
                    console.log(`- Pushed ${commitCount} commit(s) to ${repoName}`);
                    break;
                case 'IssuesEvent':
                    console.log(`- ${event.payload.action.toUpperCase()} an issue in ${repoName}`);
                    break;
                case 'WatchEvent':
                    console.log(`- Starred ${repoName}`);
                    break;
                case 'CreateEvent':
                    console.log(`- Created a new ${event.payload.ref_type} in ${repoName}`);
                    break;
                default:
                    console.log(`- Triggered a ${event.type} in ${repoName}`);
            }
        })
        console.log("");
    } catch(error){
        console.error(`ERROR: An error occurred while fetching data for user ${user}.`, error);
    }
}

fetchGithubActivity(username);