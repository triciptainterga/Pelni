let myTable;
let IdGlb = [];


$(document).ready(function () {



    myTable = $('#TaskboardTicket').DataTable({
        searching: true,
        columnDefs: [{
            className: 'select-checkbox',
            targets: 0,
        }],
        select: {
            style: 'multi', // 'single', 'multi', 'os', 'multi+shift'
            selector: 'td:first-child',
        },
        order: [
            [1, 'asc'],
        ],
    });

    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toISOString().split('T')[1].slice(0, 5);
    // Set min attribute to today's date and now's time

    myTable.on('click', 'tbody td:first-child', function (e) {
        var isSelected = $(this).hasClass('selected');

        if (isSelected) {
            // Row is selected, perform unselect action
            $(this).removeClass('selected');

            console.log("Row unselected");
        } else {
            // Row is not selected, perform select action
            $(this).addClass('selected');

            var idValue = $(this).attr('id');
            console.log("Row selected");

        }

        var totalSelected = $('.selected').length;


        if (totalSelected > 0)
            $('#DivButtonAction').show()
        else
            $('#DivButtonAction').hide()




    });

    $('#MyTableCheckAllButton').click(function (e) {
        e.preventDefault();

        if (myTable.rows({
            selected: true
        }).count() > 0) {
            myTable.rows().deselect();
            $('#DivButtonAction').hide()

            return;
        }




        myTable.rows().select();

        var totalSelected = $('.selected').length;



        if (totalSelected > 0)
            $('#DivButtonAction').show()
        else
            $('#DivButtonAction').hide()
    });



    getData();
   

    //    if (userLevel = "layer1") {
    //        $('#btnApprove').hide();
    //    }

    $('#filesnya').on('change', function () {

        var fileName = $(this).val().split('\\').pop();
        if (fileName.length > 100) {
            fileName = fileName.substring(0, 100) + '...';

        }
        // Update the label text
        $(this).next('.custom-file-label').html(fileName);

    });


    $("#DivSateSchedule").hide()
    //$("#btnApprove").hide()
    $("#TaskboardTicket").show()
    $("#TaskboardTicket1").hide()
    $("#DivButtonAction").hide()


});
function getData() {


    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'', TrxUserName: '', TrxAction: 'Distribute'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = "";

            myTable.clear().draw();
            for (i = 0; i < json.length; i++) {

                var d = new Date(json[i].createdate);
                
            
                //<a  href='#' onclick=showUpdate('" + json[i].id + "') > <i class='fa fa-edit'></i></a >"

                var urlClick = "<td><a  href='#' onclick=edit('" + json[i].IVC_ID + "') > <i class='fa fa-edit text-primary'></i></a ></td >"


                var errorData = "";
                if (json[i].error_list_que == "0")
                    errorData = "Masalah di list que"
                if (json[i].error_thread == "0")
                    errorData = "Masalah di thread"
                if (json[i].error_uidesk == "0")
                    errorData = "Masalah di uidesk inbox"
                //alert(statusMessage)


                

              

                //var chk = "<input type='checkbox' id='select'>";


                myTable.row.add(["", json[i].IVC_ID, json[i].EMAIL_ID, json[i].EFROM, json[i].agent, json[i].DIRECTION, json[i].CNT, json[i].ESUBJECT, errorData, urlClick]).draw(false);

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })



}
function getdataCampaintName() {



    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'', TrxUserName: '', TrxAction: 'GetValues'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = "";
            var dropdown = $('#FilterCampaignName');
            dropdown.empty();
            dropdown.append('<option  value="">Choose Selected</option>');

            for (i = 0; i < json.length; i++) {

                dropdown.append('<option  value="' + json[i].name + '">' + json[i].name + '</option>');

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })



}
//function TrmCategoryDetail(category,data) {



//    $.ajax({
//        type: "POST",
//        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
//        data: "{TrxID:'" + category +"', TrxUserName: '" + data + "', TrxAction: 'UIDESK207'}",
//        contentType: "application/json; charset=utf-8",
//        dataType: "json",
//        success: function (data) {
//            var json = JSON.parse(data.d);
//            var i = "";

//            myTable.clear().draw();
//            for (i = 0; i < json.length; i++) {

//                var d = new Date(json[i].createdate);
//                var milisegundos = parseInt(json[i].createdate.replace("/Date(", "").replace(")/", ""));
//                var newDate = new Date(milisegundos).toLocaleDateString("en-UE");
//                var newTime = new Date(milisegundos).toLocaleTimeString("en-UE");
//                var ConverTanggal = newDate + ' ' + newTime

//                //let urlClick = "<div class='dropdown'>" +
//                //    "<a data-toggle='dropdown' href='#'><i class='ti-more-alt rotate-90 text-black'></i></a>" +
//                //    "<div class='dropdown-menu dropdown-menu-right'>" +
//                //    "<a class='dropdown-item' href='#' onclick=showdelete('" + json[i].id + "')><i class='fa fa-trash'></i> delete</a>" +
//                //    "<a class='dropdown-item' href='#' onclick=showUpdate('" + json[i].id +"')><i class='fa fa-edit'></i> delete</a>" +
//                //    "</div>" +
//                //    "</div>"
//                var urlClick = "<div class='dropdown'>" +
//                    "<a data-toggle='dropdown' href='#'><i class='ti-more-alt rotate-90 text-black'></i></a>" +
//                    "<div class='dropdown-menu dropdown-menu-right'>";

//                if (json[i].status == "" || json[i].status == null) {
//                    urlClick += "<a class='dropdown-item' href='#' onclick=showUpdate('" + json[i].id + "')><i class='fa fa-edit'></i> Update</a>";
//                }

//                urlClick += "<a class='dropdown-item' href='#' onclick=showdelete('" + json[i].id + "')><i class='fa fa-trash'></i> Delete</a>" +
//                    "</div>" +
//                    "</div>";
//                if (json[i].status == "1") {
//                    var TrxParam = "<span class='badge badge-pill badge-success' style='width: 60px;'>Success</span>"
//                } else {
//                    var TrxParam = "<span class='badge badge-pill badge-info' style='width: 60px;'>Unsent</span>"
//                }
//                if (json[i].flag == "0") {
//                    var flag = "Upload"
//                } else if (json[i].flag == "1") {
//                    var flag = "Approve"
//                } else if (json[i].flag == "2") {
//                    var flag = "Sent To Jatis"
//                }

//                //var chk = "<input type='checkbox' id='select'>";


//                myTable.row.add([json[i].id, json[i].id_upload, json[i].phonenumber, json[i].message, flag, TrxParam, json[i].campaintName, ConverTanggal, urlClick]).draw(false);

//            }

//        },
//        error: function (xmlHttpRequest, textStatus, errorThrown) {
//            console.log(xmlHttpRequest.responseText);
//            console.log(textStatus);
//            console.log(errorThrown);
//        }
//    })

//    $('#MyTableCheckAllButton').click(function (e) {
//        e.preventDefault();
//        if (myTable.rows({
//            selected: true
//        }).count() > 0) {
//            myTable.rows().deselect();
//            return;
//        }

//        myTable.rows().select();
//    });

//    myTable.on('select deselect', function (e, dt, type, indexes) {
//        if (type === 'row') {
//            // We may use dt instead of myTable to have the freshest data.
//            if (dt.rows().count() === dt.rows({
//                selected: true
//            }).count()) {
//                // Deselect all items button.
//                $('#MyTableCheckAllButton i').attr('class', 'far fa-check-square');
//                return;
//            }

//            if (dt.rows({
//                selected: true
//            }).count() === 0) {
//                // Select all items button.
//                $('#MyTableCheckAllButton i').attr('class', 'far fa-square');
//                return;
//            }

//            // Deselect some items button.
//            $('#MyTableCheckAllButton i').attr('class', 'far fa-minus-square');
//        }
//    });


//    $('#btnApprove').click(function (e) {
//        e.preventDefault();


//        swal({
//            title: "Do you want to process?",
//            icon: "warning",
//            buttons: true,
//            dangerMode: true,
//        })
//            .then((willDelete) => {
//                if (willDelete) {

//                    var ids = $.map(myTable.rows('.selected').data(), function (item) {
//                        //return item[1]




//                                    $.ajax({
//                                        type: "POST",

//                                        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
//                                        data: "{TrxID:'" + item[1] + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UIDESK208'}",
//                                        contentType: "application/json; charset=utf-8",
//                                        dataType: "json",
//                                        success: function (data) {
//                                            var json = JSON.parse(data.d);

//                                          window.location.href = window.location.href;

//                                        },
//                                        error: function (xmlHttpRequest, textStatus, errorThrown) {
//                                            console.log(xmlHttpRequest.responseText);
//                                            console.log(textStatus);
//                                            console.log(errorThrown);
//                                        }
//                                    })
//                    });


//                }
//            });



//    });
//    $('#btnCampaint').click(function (e) {
//        e.preventDefault();

//        $("#modal-name").modal('show');

//        IdGlb = $.map(myTable.rows('.selected').data(), function (item) {
//            return item[1]
//        });



//    });
//    $('#btnDelete').click(function (e) {
//        e.preventDefault();


//        e.preventDefault();


//        swal({
//            title: "Do you want to process?",
//            icon: "warning",
//            buttons: true,
//            dangerMode: true,
//        })
//            .then((willDelete) => {
//                if (willDelete) {

//                    var ids = $.map(myTable.rows('.selected').data(), function (item) {
//                        //return item[1]



//                        $.ajax({
//                            type: "POST",

//                            url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
//                            data: "{TrxID:'" + item[1] + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UIDESK209'}",
//                            contentType: "application/json; charset=utf-8",
//                            dataType: "json",
//                            success: function (data) {
//                                var json = JSON.parse(data.d);

//                              window.location.href = window.location.href;

//                            },
//                            error: function (xmlHttpRequest, textStatus, errorThrown) {
//                                console.log(xmlHttpRequest.responseText);
//                                console.log(textStatus);
//                                console.log(errorThrown);
//                            }
//                        })
//                    });


//                }
//            });
//    });
//}

function ChangeType(val) {

    if ($("#UploadType").val() == "1") {
        $("#DivSateSchedule").show()
    } else {
        $("#DivSateSchedule").hide()
    }
    $("#btnApprove").show()
}
function Submit() {
    var DateSchedule = $("#DateSchedule").val();

    if ($("#filesnya").val() == "") {
        alert("Please selected file.")
        return false;
    }
    if ($("#UploadType").val() == "") {
        alert("Please selected type.")
        return false;
    }
    if ($("#UploadType").val() == "2") {


        if (DateSchedule == "") {
            alert("Please selected date schedule.")
            return false;
        }


    }



    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true
    })
        .then((willDelete) => {
            if (willDelete) {

                $.blockUI();
                //e.preventDefault();
                var fileInput = $('#filesnya')[0];
                var file = fileInput.files[0];


                var reader = new FileReader();

                reader.onload = function (e) {
                    var data = new Uint8Array(e.target.result);
                    var workbook = XLSX.read(data, { type: 'array' });
                    var sheetName = workbook.SheetNames[0];
                    var sheet = workbook.Sheets[sheetName];
                    var jsonData = XLSX.utils.sheet_to_json(sheet, { raw: true });
                    console.log(jsonData);


                    jsonData.forEach(function (item) {
                        item.Message = item.Message.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                    });


                    var JobName = "sms_" + generateRandomAlphaNumeric(10);
                    $.ajax({
                        type: "POST",
                        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterComboUpload",
                        data: "{TrxID:'" + DateSchedule + "', TrxUserName: '" + JSON.stringify(jsonData) + "', TrxAction: 'UIDESKUpload',JobName:'" + JobName + "'}",
                        //data: JSON.stringify(jsonData),
                        contentType: "application/json; charset=utf-8",
                        dataType: "json",
                        success: function (data) {
                            //var json = JSON.parse(data.d);

                            if ($("#UploadType").val() == "1") {
                                CreateJobs(DateSchedule, JobName);
                            } else {
                                window.location.href = window.location.href;
                                $.unblockUI();
                            }





                        },
                        error: function (xmlHttpRequest, textStatus, errorThrown) {
                            console.log(xmlHttpRequest.responseText);
                            console.log(textStatus);
                            console.log(errorThrown);
                            $.unblockUI();
                        }
                    })


                };

                reader.readAsArrayBuffer(file);


                $("#TaskboardTicket").hide()
                $("#TaskboardTicket1").show()
                $("#DivButtonAction").show()
            }
        });

}
function generateRandomAlphaNumeric(length) {
    var result = '';
    var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}
function convertDateTimeToCron(datetimeStr) {

    var dateTime = new Date(datetimeStr);

    // Extract date components
    var year = dateTime.getFullYear();
    var month = dateTime.getMonth() + 1; // Month is zero-based, so add 1
    var day = dateTime.getDate();
    var hour = dateTime.getHours();
    var minute = dateTime.getMinutes();

    // Construct cron expression
    var cronExpression = `0 ${minute} ${hour} ${day} ${month} ? ${year}`;

    return cronExpression;
}

function CreateJobs(Scheduler, JobName) {




    //var nameScheduler = $('#nameScheduler').val() + generateRandomAlphaNumeric(5);
    var DateScheduler = Scheduler;



    var cronExpression = convertDateTimeToCron(DateScheduler);
    $.ajax({
        type: "POST",
        url: "ScheduleService.asmx/ScheduleNewJob",
        data: "{message:'" + JobName + "', cronExpression: '" + cronExpression + "',SchedulerDate:'" + DateScheduler + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",

        //            DateTime: 2024 - 07 - 12 03: 15: 00
        //Cron Expression: 15 3 12 7 4
        success: function (data) {
            //var json = JSON.parse(data.d);
            //window.location.href = window.location.href;
            //$.unblockUI();


        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        },
        complete: function () {
            window.location.href = window.location.href;
            $.unblockUI();
        }
    })

    //$("#modal-name").modal('hide');
    //window.location.href = "UploadSmsBlast.aspx";

}
function edit(TrxID) {

    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

                $.blockUI();
              
                //return item[1]

                $.ajax({
                    type: "POST",

                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                    data: "{TrxID:'" + TrxID + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'UpdateDistribution'}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function (data) {

                        window.location.href = window.location.href;


                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    }
                })
            }

        });

}





function ButtonActionApprove() {
    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

                $.blockUI();
                IdGlb = [];

                var ids = $.map(myTable.rows('.selected').data(), function (item) {
                    IdGlb.push(item[1]); // Assuming 'id' is the property holding the ID in your data
                });


                //return item[1]

                $.ajax({
                    type: "POST",

                    url: "WebServiceGetDataMaster.asmx/UpdateItems",
                    //data: "{TrxID:'" + id + "', TrxUserName: '', TrxAction: 'UIDESK209'}",
                    data: JSON.stringify({ ids: IdGlb }),
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function (data) {

                        window.location.href = window.location.href;


                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    }
                })
            }

        });

}