function loadJSON(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Could not save to localStorage', e);
    }
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

let currentUser = loadJSON('Movie-User-Profile', {
    username: "Movie Fan",
    avatar: "👤"
});

    const profileWidget = document.getElementById('profile-widget');
    const dropdownMenu = document.getElementById('dropdown-menu');

    profileWidget.addEventListener('click', (event) => {
        event.stopPropagation();
        dropdownMenu.classList.toggle('show');
    });

    window.addEventListener('click', () => {
        if(dropdownMenu.classList.contains('show')){
            dropdownMenu.classList.remove('show');
        }
    });
    


const initialCommunities = [
    {
        id: "Horror",
        title: "Horror Fans",
        posts: [
            { id: 1, author: "Horror Fan1", avatar: "", text: "I love horror movies", replies: [] },
            { id: 2, author: "Horror Fan2", avatar: "", text: "Me too!", replies: [] }
        ]
    },
    {
        id: "Action",
        title: "Action Fans",
        posts: [
            { id: 3, author: "Action Fan1", avatar: "", text: "Im a big fan of action movies", replies: [] }
        ]
    },
    {
        id: "Mystery",
        title: "Mystery Fans",
        posts: [
            { id: 4, author: "Mystery Fan1", avatar: "", text: "I like to watch mystery movies", replies: [] }
        ]
    },
    {
        id: "Comedy",
        title: "Comedy Fans",
        posts: [
            { id: 5, author: "Comedy Fan1", avatar: "", text: "Comedy movies are my favorite", replies: [] }
        ]
    },
    {
        id: "Drama",
        title: "Drama Fans",
        posts: [
            { id: 6, author: "Drama Fan1", avatar: "", text: "Drama is the best genre!", replies: []}
        ]
    },
    {
        id: "Fantasy",
        title: "Fantasy Fans",
        posts: [
            { id: 7, author: "Fantasy Fan1", avatar: "", text: "Fantasy has the best movies", replies: [] }
        ]
    },
    {
        id: "Romance",
        title: "Romance Fans",
        posts: [
            { id: 8, author: "Romance Fan1", avatar: "", text: "Romance is my favorite!", replies: [] }
        ]
    }
];

let communities = loadJSON('Movie-Communities', initialCommunities);


const seen = new Set();
communities = communities.filter(g => {
    const key = g.title.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
});


initialCommunities.forEach(defaultGroup => {
    const exists = communities.some(g =>
        g.id === defaultGroup.id ||
        g.title.trim().toLowerCase() === defaultGroup.title.trim().toLowerCase()
    );
    if (!exists) communities.push(defaultGroup);
});

saveJSON('Movie-Communities', communities);
    let activeGroupId = null;

    const groupListElement = document.getElementById('group-list');
    const currentGroupTitleElement = document.getElementById('current-group-title');
    const postFormContainer = document.getElementById('post-form-container');
    const postsFeedElement = document.getElementById('posts-feed');
    const postContentInput = document.getElementById('post-content');

function updateProfileUI() {
    document.getElementById('display-username').innerText = currentUser.username;
    document.getElementById('display-avatar').innerText = currentUser.avatar;


    let userPostCount = 0;
    communities.forEach(group => {
        group.posts.forEach(post => {
            if (post.author === currentUser.username) userPostCount++
        });
    });

    document.getElementById('post-count-display').innerText = `${userPostCount} Post${userPostCount === 1 ? '' : 's'}`;
}

    function renderSidebar() {
        groupListElement.innerHTML = '';
            communities.forEach(group => {
                const groupDiv = document.createElement('div');
    groupDiv.className = `group-item ${activeGroupId === group.id ? 'active' : ''}`;
    groupDiv.innerText = group.title;

                groupDiv.onclick = () => selectCommunity(group.id);
    groupListElement.appendChild(groupDiv);
            });
        }


    function selectCommunity(groupId) {
        activeGroupId = groupId;
            const group = communities.find(g => g.id === groupId);

    currentGroupTitleElement.innerText = group.title;
    postFormContainer.style.display = 'block';

    renderFeed(group.posts);
    renderSidebar();
        }

    function renderFeed(posts) {
        postsFeedElement.innerHTML = '';
    if (!posts || posts.length === 0) {
        postsFeedElement.innerHTML = '<p style="color: #666; italic;">No posts here yet</p>';
    return;
            }

            posts.forEach(post => {
                const isOwnPost = post.author === currentUser.username;
                const postAvatar = isOwnPost ? currentUser.avatar : (post.avatar || "👤");

                const replies = post.replies || [];
                let repliesHTML = '';
                replies.forEach(reply => {
                    const isOwnReply = reply.author === currentUser.username;
                    const replyAvatar = isOwnReply ? currentUser.avatar : (reply.avatar || "👤");
                    repliesHTML += `
                        <div class="reply-item">
                                    <div class="reply-author">${escapeHTML(replyAvatar)} @${escapeHTML(reply.author)} ${isOwnReply ? '<span class="you-badge">You</span>' : ''}</div>
                                    <div class="reply-text">${escapeHTML(reply.text)}</div>
                                </div>
                            `;
                });

                const postDiv = document.createElement('div');
                postDiv.className = `post ${isOwnPost ? 'own-post' : ''}`;
                postDiv.innerHTML = `
                    <div class="post-header">
                        <div class="post-author-info">
                            <span>${escapeHTML(postAvatar)}</span>
                            <div class="post-author">@${escapeHTML(post.author)}</div>
                            ${isOwnPost ? '<span class="you-badge">You</span>' : ''}
                                </div>
                            ${isOwnPost ? `<button class="btn-delete" onclick="deletePost(${post.id})">Delete</button>` : ''}
                            </div>
                            <div class="post-text">${escapeHTML(post.text)}</div>
                            <div class="replies-section">
                                ${repliesHTML}
                                <div class="reply-input-container">
                                <input type="text" id="reply-input-${post.id}" placeholder="Reply as ${escapeHTML(currentUser.username)}..."/>
                                    <button class="btn-reply" onclick="addReply(${post.id})">Reply</button>
                                </div>
                            </div>
                        `;
                postsFeedElement.appendChild(postDiv);
            });
        }

    function createNewPost() {
            const text = postContentInput.value.trim();
    if (!text || !activeGroupId) return;

    const group = communities.find(g => g.id === activeGroupId);

    group.posts.unshift({
        id: Date.now(),
        author: currentUser.username,
        avatar: currentUser.avatar,
        text: text,
        replies: []
     });

        saveJSON('Movie-Communities', communities);
        postContentInput.value = '';
        updateProfileUI();
        renderFeed(group.posts);
    
    }

    function addReply(postId) {
        const replyInput = document.getElementById(`reply-input-${postId}`);
        const text = replyInput.value.trim();
        if (!text || !activeGroupId) return;

        const group = communities.find(g => g.id === activeGroupId);
        const post = group.posts.find(p => p.id === postId);

        if (!post.replies) post.replies = [];

        post.replies.push({
            id: Date.now(),
            author: currentUser.username,
            avatar: currentUser.avatar,
            text: text
        });

        saveJSON('Movie-Communities', communities);
        renderFeed(group.posts);
    }

    function deletePost(postId) {
            if (!activeGroupId) return;
            const group = communities.find(g => g.id === activeGroupId);
            group.posts = group.posts.filter(post => post.id !== postId);
            saveJSON('Movie-Communities', communities);
            updateProfileUI();
            renderFeed(group.posts);
}

updateProfileUI();

    renderSidebar();

