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
                              axios.get(`${url}/Register/GetUserAll/${localStorage.getItem('User')}`, {
                              })
                                    .then(function (res) {
                                          if (res.status == 200) {
                                                switch (res.data.typeUser.includes('C') || res.data.typeUser.includes('WW')) {
                                                      case true:
                                                            userConfiguration()

                                                            axios.get(`${url}/Register/GetDepartament/${localStorage.getItem("User")}`, {
                                                                  responseType: 'json'
                                                            })
                                                                  .then(function (res) {
                                                                        Departament = res.data
                                                                        if(Departament != 'DIRECCIÓN GENERAL'){
                                                                              document.getElementById("ControlAssistance").hidden = true
                                                                        }else{
                                                                              document.getElementById("ControlAssistance").hidden = false
                                                                        }
                                                                        
                                                                        GetAll()
                                                                  })
                                                                  .catch(function (error) {
                                                                        if (error.response) {
                                                                              swal({
                                                                                    title: "Error de Connection",
                                                                                    text: "Contactarse con Mesa de Ayuda",
                                                                                    icon: "error",
                                                                              });
                                                                        }
                                                                  });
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


