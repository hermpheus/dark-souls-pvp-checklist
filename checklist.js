class checklist {
    constructor() {
        this.profiles = this.getProfiles();

        if(!this.profiles)
            this.profiles = {'default': []};

        this.populateProfiles(this.profiles);
    }

    populateProfiles() {
        let dropdown = document.getElementById('profiles');;
        for(let i of Object.entries(this.profiles)) {
            let node = window.document.createElement('option');
            node.text = i[0];
            dropdown.appendChild(node);
        }
    }

    getProfiles() {
        JSON.parse(window.localStorage.getItem('profiles'))
    }

    setProfiles(profiles) {
        window.localStorage.setItem('profiles', JSON.stringify(profiles));
    }
}

new checklist();
