function security() {
    axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
    })
        .then(function (res) {
            if (res.status == 200) {
                if (res.data == 'Desvinculado') {
                    localStorage.clear();
                    window.location.replace('/index.html')
                    swal({
                        title: `Usuario Desvinculado`,
                        icon: "error"
                    })
                } else if (res.data == 'Activo') {
                    axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                    })
                        .then(function (res) {
                            if (res.status == 200) {
                                switch (res.data == "C" || res.data.includes('WW')|| res.data.includes('+')) {
                                    case res.data.includes('^') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('#') == true || res.data.includes('@') == true || res.data.includes('!') == true || res.data.includes('&'):
                                        swal({
                                            title: "NO POSEE PERMISO DE ADMINISTRADOR",
                                            text: "Comuniquese con el Administrador",
                                            icon: "error",
                                            buttons: {
                                                Ok: true

                                            },
                                        })
                                            .then((value) => {
                                                switch (value) {
                                                    case "Ok":
                                                        window.location.replace('/index.html')
                                                        break;
                                                    default:
                                                        window.location.replace('/index.html')
                                                        break;
                                                }

                                            });
                                        break;
                                    case true:
                                        ProvinceID()
                                        GetAll()
                                        break;
                                    default:
                                        swal({
                                            title: "NO POSEE PERMISO DE ADMINISTRADOR",
                                            text: "Comuniquese con el Administrador",
                                            icon: "error",
                                            buttons: {
                                                Ok: true

                                            },
                                        })
                                            .then((value) => {
                                                switch (value) {
                                                    case "Ok":
                                                        window.location.replace('/index.html')
                                                        break;
                                                    default:
                                                        window.location.replace('/index.html')
                                                        break;
                                                }

                                            });
                                        break;
                                }
                            }
                        })
                }
            }
        })
}

function securityH() {
    axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
    })
        .then(function (res) {
            if (res.status == 200) {
                if (res.data == 'Desvinculado') {
                    localStorage.clear();
                    window.location.replace('/index.html')
                    swal({
                        title: `Usuario Desvinculado`,
                        icon: "error"
                    })
                } else if (res.data == 'Activo') {
                    axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                    })
                        .then(function (res) {
                            if (res.status == 200) {
                                switch (res.data == "C" || res.data.includes('WW')|| res.data.includes('+')) {
                                    case res.data.includes('^') == true || res.data.includes('*') == true || res.data.includes('$') == true || res.data.includes('#') == true || res.data.includes('@') == true || res.data.includes('!') == true || res.data.includes('&'):
                                        swal({
                                            title: "NO POSEE PERMISO DE ADMINISTRADOR",
                                            text: "Comuniquese con el Administrador",
                                            icon: "error",
                                            buttons: {
                                                Ok: true

                                            },
                                        })
                                            .then((value) => {
                                                switch (value) {
                                                    case "Ok":
                                                        window.location.replace('/index.html')
                                                        break;
                                                    default:
                                                        window.location.replace('/index.html')
                                                        break;
                                                }

                                            });
                                        break;
                                    case true:
                                        GetAll()
                                        break;
                                    default:
                                        swal({
                                            title: "NO POSEE PERMISO DE ADMINISTRADOR",
                                            text: "Comuniquese con el Administrador",
                                            icon: "error",
                                            buttons: {
                                                Ok: true

                                            },
                                        })
                                            .then((value) => {
                                                switch (value) {
                                                    case "Ok":
                                                        window.location.replace('/index.html')
                                                        break;
                                                    default:
                                                        window.location.replace('/index.html')
                                                        break;
                                                }

                                            });
                                        break;
                                }
                            }
                        })
                }
            }
        })
}