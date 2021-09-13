(function(){
    function populateProfiles() {
        let dropdown = document.getElementById('profiles');
        removeOptions(dropdown);
        for(let i of Object.entries(profiles)) {
            let node = window.document.createElement('option');
            node.text = i[0];
            dropdown.appendChild(node);
        }
    }

    function removeOptions(select) {
        while(select.firstChild) {
            select.removeChild(select.firstChild);
        }
    }

    function getProfiles() {
        return JSON.parse(window.localStorage.getItem('profiles'))
    }

    function setProfiles() {
        window.localStorage
            .setItem('profiles', JSON.stringify(profiles));
    }

    function watchClicks() {
        profileAdd.addEventListener('click', addProfile);
    }

    function addProfile(event) {
        document.getElementById('profileAddText')
            .setAttribute('style', 'visibility: visible');
        document.getElementById('profileAdd')
            .removeEventListener('click', addProfile)
        document.getElementById('profileAdd')
            .addEventListener('click', saveProfile);
    }

    function saveProfile() {
        let newProfileName = document.getElementById('profileAddText').value;
        profiles[newProfileName] = [];
        setProfiles();
        populateProfiles();
        document.getElementById('profiles').value = newProfileName;
        document.getElementById('profileAddText')
            .setAttribute('style', 'visibility: hidden');
        document.getElementById('profileAddText')
            .value = '';
        document.getElementById('profileAdd')
            .removeEventListener('click', saveProfile);
        document.getElementById('profileAdd')
            .addEventListener('click', addProfile);
    }

    let profiles = getProfiles();

    if(!profiles)
        profiles = {'default': []};

    populateProfiles();

    watchClicks();

})();
