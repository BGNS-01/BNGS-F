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
                                                switch (res.data == "C" || res.data.includes('ALCEA')) {
                                                      case res.data.includes('^') == true || res.data.includes('&') == true || res.data.includes('$') == true || res.data.includes('#') == true || res.data.includes('@') == true || res.data.includes('!') == true:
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
                                                            userConfiguration()
                                                            AddDescription.hidden = true
                                                            Classification()
                                                            Types()
                                                            TypesProperty()
                                                            Unit()
                                                            Departaments()
                                                            Provinces()
                                                            GroupProperty()
                                                            getAll()
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "ESTE SISTEMA NO LE CORRESPONDE",
                                                                  text: "Comuniquese con el Administrador",
                                                                  icon: "error",
                                                                  buttons: {
                                                                        Ok: true

                                                                  },
                                                            })
                                                                  .then((value) => {
                                                                        switch (value) {
                                                                              case "Ok":
                                                                                    localStorage.clear();
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                              default:
                                                                                    localStorage.clear();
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

function securityGrafic() {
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
                                                switch (res.data == "C" || res.data.includes('ALCEA')) {
                                                      case res.data.includes('^') == true || res.data.includes('&') == true || res.data.includes('$') == true || res.data.includes('#') == true || res.data.includes('@') == true || res.data.includes('!') == true:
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
                                                            userConfiguration()
                                                            Get(0, 'Clasificaciones')
                                                            break;
                                                      default:
                                                            swal({
                                                                  title: "ESTE SISTEMA NO LE CORRESPONDE",
                                                                  text: "Comuniquese con el Administrador",
                                                                  icon: "error",
                                                                  buttons: {
                                                                        Ok: true

                                                                  },
                                                            })
                                                                  .then((value) => {
                                                                        switch (value) {
                                                                              case "Ok":
                                                                                    localStorage.clear();
                                                                                    window.location.replace('/index.html')
                                                                                    break;
                                                                              default:
                                                                                    localStorage.clear();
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
