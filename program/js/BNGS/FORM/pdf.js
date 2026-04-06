switch (user) {
      case user = null:
            window.location.replace('/index.html')
            break;
      default:
            security()

            var Link = window.location.search
            Link = Link.replaceAll("?", "")

            function Get() {
                  axios.get(`${url}/Formularios/GetDataByID/${Link}`, {
                        responseType: 'json'
                  })
                        .then(function (res) {
                              axios.post(`${url}/Formularios/PostHistorial`, {
                                    User: localStorage.getItem("User"),
                                    Nota: 'Se ha generado el archivo' + res.data.code,
                                    Date: '',
                                    FormularioID: +Link,
                              }).then(function (response) {
                                    document.getElementById('volNo').value = res.data.code
                                    document.getElementById('fecha').value = res.data.date
                                    document.getElementById('asunto').value = res.data.subject
                                    document.getElementById('anexo').value = res.data.attached
                                    document.getElementById('observaciones').value = res.data.observations
                                    const anexo = document.getElementById('anexo')
                                    var splitanexo = anexo.value.match(/[a-zA-Z]/g)
                                    if (splitanexo.length < 104) {
                                          var input = document.createElement('input');
                                          input.type = 'text';
                                          input.id = anexo.id;
                                          input.value = anexo.value;
                                          input.style.border = 'none';
                                          input.style.borderBottom = '1px solid black';
                                          input.style.marginTop = '5px';
                                          input.style.textAlign = 'justify';
                                          input.style.width = '91%';
                                          input.style.fontSize = '12px';

                                          anexo.parentNode.replaceChild(input, anexo);
                                    }

                                    if (splitanexo.length >= 104 && splitanexo.length < 208) {
                                          document.getElementById('anexo').style.height = '28px';
                                    }


                                    if (splitanexo.length >= 208 && splitanexo.length < 309) {
                                          document.getElementById('anexo').style.height = '38px';
                                    }

                                    const observaciones = document.getElementById('observaciones')
                                    var splitobservaciones = observaciones.value.match(/[a-zA-Z]/g)
                                    if (splitobservaciones.length < 104) {
                                          var input = document.createElement('input');
                                          input.type = 'text';
                                          input.id = observaciones.id;
                                          input.value = observaciones.value;
                                          input.style.border = 'none';
                                          input.style.borderBottom = '1px solid black';
                                          input.style.marginTop = '5px';
                                          input.style.textAlign = 'justify';
                                          input.style.width = '91%';
                                          input.style.fontSize = '12px';

                                          observaciones.parentNode.replaceChild(input, observaciones);
                                    }

                                    if (splitobservaciones.length >= 104 && splitobservaciones.length < 208) {
                                          document.getElementById('observaciones').style.height = '28px';
                                    }
                                    if (splitobservaciones.length >= 208 && splitobservaciones.length < 349) {
                                          document.getElementById('observaciones').style.height = '55px';
                                    }

                                    if(splitanexo.length < 193 && splitobservaciones.length < 206 ){
                                          document.getElementById('footerDirector').style.marginTop = '20px'
                                    }
                                    window.print()

                              })
                        }).catch(function (error) {
                              if (error.response) {
                                    swal({
                                          title: "Error de Connection",
                                          text: "Contactarse con Mesa de Ayuda",
                                          icon: "error",
                                    });
                              }
                        });
            }

            break;
}