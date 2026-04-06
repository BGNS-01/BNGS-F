function view() {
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
                                          TypeUser = res.data
                                          switch (res.data == 'C' || res.data.includes('WW')) {
                                                case true:
                                                      Get()
                                                      getName()
                                                      GetDespacho()
                                                      break;
                                                default:
                                                      Get()
                                                      getName()
                                                      GetDespacho()
                                                      break;
                                          }
                                    })
                        }
                  }
            })
}

function security2() {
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
                                          switch (res.data == 'C' || res.data.includes('WW')) {
                                                case true:
                                                      Get()
                                                      GetReceived()
                                                      GetDespacho()
                                                      getName()
                                                      document.getElementById("asign").hidden = false
                                                      document.getElementById("terminate").hidden = false
                                                      break;
                                                default:
                                                      Get()
                                                      getName()
                                                      GetDespacho()
                                                      document.getElementById("asign").hidden = true
                                                      document.getElementById("terminate").hidden = true
                                                      break;
                                          }
                                    })
                        }
                  }
            })
}

function clientService() {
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
                              }).then(function (res) {
                                    switch (res.data == 'C' || res.data.includes('WW')) {
                                          case true:
                                                Get()
                                                getName()
                                                GetReceived()
                                                document.getElementById("asign").hidden = false
                                                document.getElementById("terminate").hidden = false
                                                break;
                                          default:
                                                Get()
                                                getName()
                                                GetReceived()
                                                
                                                
                                                document.getElementById("terminate").hidden = true
                                                break;
                                    }
                              })
                        }
                  }
            })
}

function confirmUser() {
      axios.get(`${url}/Register/GetDepartament/${localStorage.getItem('User')}`, {
      })
            .then(function (res) {
                  if (res.data == "SERVICIO AL CLIENTE") {
                        clientService()
                  } else {
                        swal({
                              title: "NO POSEE PERMISO",
                              text: "Comuniquese con el Administrador",
                              icon: "error",
                              buttons: {
                                    Ok: true

                              },
                        })
                              .then((value) => {
                                    switch (value) {
                                          case "Ok":
                                                window.location.replace('/view/BNGS/CC/Entry/Received.html')
                                                break;
                                          default:
                                                window.location.replace('/view/BNGS/CC/Entry/Received.html')
                                                break;
                                    }

                              });
                  }
            })
}
