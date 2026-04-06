function security() {
    axios.get(`${url}/Register/GetState/${localStorage.getItem('User')}`, {
    })
        .then(function (res) {
            if (res.status == 200) {
                if (res.data == 'Inactivo') {
                    localStorage.clear();
                    window.location.replace('/index.html')
                    swal({
                        title: `Usuario Inactivo`,
                        icon: "error"
                    })
                } else if (res.data == 'Activo') {
                    axios.get(`${url}/Register/GetUser/${localStorage.getItem('User')}`, {
                    })
                        .then(function (res) {
                            if (res.status == 200) {
                                switch (res.data) {
                                    case 'C':
                                    case 'DG':
                                        userConfiguration()
                                        Get()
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
                                                        window.location.replace('index.html')
                                                        break;
                                                    default:
                                                        window.location.replace('index.html')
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
