let myTable;
let IdGlb = [];

const StatusEnum = {
    1: 'Success',
    2: 'Missing Parameter',
    3: 'Invalid User Id or Password',
    4: 'Invalid Message',
    5: 'Invalid MSISDN',
    6: 'Invalid Sender',
    7: 'Client’s IP Address is not allowed',
    8: 'Internal Server Error',
    9: 'Invalid Division',
    10: 'Rate Limit Login',
    20: 'Invalid Channel',
    21: 'Invalid User Id or Password'

};

$(document).ready(function () {

    var userLevel = $("#TrxLayerUser").val();

    if (userLevel == "layer1")
        $('#ButtonActionApprove').hide();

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
    $("#DateSchedule").attr('min', `${today}T${now}`);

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



    getDataSms("All", "");
    getdataCampaintName();
    DDlStatus();
    DDlFlag();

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
function getDataSms(category, data) {


    $.ajax({
        type: "POST",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'" + category + "', TrxUserName: '" + data + "', TrxAction: 'UIDESK207'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = "";

            myTable.clear().draw();
            for (i = 0; i < json.length; i++) {

                var d = new Date(json[i].createdate);
                var milisegundos = parseInt(json[i].createdate.replace("/Date(", "").replace(")/", ""));
                var newDate = new Date(milisegundos).toLocaleDateString("en-UE");
                var newTime = new Date(milisegundos).toLocaleTimeString("en-UE");
                var ConverTanggal = newDate + ' ' + newTime
                var ConverTanggal2 = "";

                if (json[i].dateSchedule != null) {
                    var e = new Date(json[i].dateSchedule);
                    var milisegundos = parseInt(json[i].dateSchedule.replace("/Date(", "").replace(")/", ""));
                    var newDate2 = new Date(milisegundos).toLocaleDateString("en-UE");
                    var newTime2 = new Date(milisegundos).toLocaleTimeString("en-UE");
                    ConverTanggal2 = newDate2 + ' ' + newTime2
                }

                //<a  href='#' onclick=showUpdate('" + json[i].id + "') > <i class='fa fa-edit'></i></a >"

                var urlClick = "<td> <a  href='#' onclick=deletedata('" + json[i].id + "') > <i class='fa fa-trash text-danger'></i></a > "
                    + "&nbsp;" + "<a  href='#' onclick=edit('" + json[i].id + "','" + json[i].status + "') > <i class='fa fa-edit text-primary'></i></a ></td >"


                let statusMessage = StatusEnum[json[i].status];
                //alert(statusMessage)

                if (json[i].status == "1") {
                    var TrxParam = "<span class='badge badge-pill badge-success' style='width: 100px;'>Success</span>"
                } else if (json[i].status == '' || json[i].status == null) {
                    var TrxParam = "<span class='badge badge-pill badge-info' style='width: 100px;'>Waiting</span>"
                
                } else {
                    var TrxParam = "<span class='badge badge-pill badge-danger' style='width: 100px;'>" + statusMessage+"</span>"
                }

                if (json[i].flag == "0") {
                    var flag = "Upload"
                } else if (json[i].flag == "1") {
                    var flag = "Approve"
                } else if (json[i].flag == "2") {
                    var flag = "Sent To Jatis"
                }

                //var chk = "<input type='checkbox' id='select'>";


                myTable.row.add(["", json[i].id, json[i].id_upload, json[i].phonenumber, json[i].message, json[i].campaintName, flag, TrxParam, ConverTanggal, ConverTanggal2, json[i].DateApprove, urlClick]).draw(false);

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
                        if (item.Message.length > 580) {
                            // Show SweetAlert (swal) when message length is greater than 580
                            Swal.fire({
                                title: 'Message is too long!',
                                text: 'The message exceeds the allowed character limit of 580.',
                                icon: 'warning',
                                confirmButtonText: 'Ok'
                            });

                            return;
                        }
                        // Replace backslashes and quotes
                        item.Message = item.Message.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
                    });

                   
                   var JobName = "sms_" + generateRandomAlphaNumeric(10);
                    $.ajax({
                        type: "POST",
                        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterComboUpload",
                        data: "{TrxID:'" + DateSchedule + "', TrxUserName: '" + JSON.stringify(jsonData) + "', TrxAction: 'UIDESKUpload',JobName:'" + JobName +"'}",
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
function edit(TrxID,status) {
    $("#ModalChannel").modal('show');
    $("#Delete").hide()
    $("#Update").show()
    $("#cusTomerPhone").prop("readonly", false);
	
    if (status == "null") {
        $("#flag").prop("disabled", true);
        $("#status").prop("disabled", true);
    } else {
        $("#flag").prop("disabled", false);
        $("#status").prop("disabled", false);
    }
    $("#Message").prop("readonly", false);
    $("#CampaintName").prop("readonly", false);
    $.ajax({
        type: "POST",

        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'" + TrxID + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'SMS_Edit'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);





            $('#IdData').val(TrxID);
            $('#cusTomerPhone').val(json[0].phonenumber);
            $("#Message").val(json[0].message);
            $("#flag").val(json[0].flag);
            //alert(json[0].status);
            $("#status").val(json[0].status);
            $("#CampaintName").val(json[0].campaintName);



        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
function deletedata(TrxID) {
    $("#ModalChannel").modal('show');
    $("#Update").hide()
    $("#Delete").show()
    $("#cusTomerPhone").prop("readonly", true);
    $("#flag").prop("disabled", true);
    $("#status").prop("disabled", true);
    $("#Message").prop("readonly", true);
    $("#CampaintName").prop("readonly", true);


    $.ajax({
        type: "POST",

        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'" + TrxID + "', TrxUserName: '" + $("#hd_sessionLogin").val() + "', TrxAction: 'SMS_Edit'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);





            $('#IdData').val(TrxID);
            $('#cusTomerPhone').val(json[0].phonenumber);
            $("#Message").val(json[0].message);
            $("#flag").val(json[0].flag);
            $("#status").val(json[0].status);
            $("#CampaintName").val(json[0].campaintName);



        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
function DDlStatus() {
    var values = [

        { id: '', name: 'Waiting' },
        { id: '1', name: 'Success' },
        { id: '2', name: 'Missing Parameter ' },
        { id: '3', name: 'Invalid User Id or Password ' },
        { id: '4', name: 'Invalid Message ' },
        { id: '5', name: 'Invalid MSISDN' },
        { id: '6', name: 'Invalid  Sender' },
        { id: '7', name: 'Client’s IP Address is not allowed ' },
        { id: '8', name: 'Internal Server Error ' },
        { id: '9', name: 'Invalid Division  ' },
        { id: '10', name: 'Rate Limit Login' },
        { id: '20', name: 'Invalid Channel' },
        { id: '21', name: 'Invalid User Id or Password ' },
        { id: '22', name: 'Token Not Available'}
        //{ id: '5', name: 'Invalid MSISDN' }


    ];
    var dropdown = $('#status');

    // Kosongkan opsi saat ini
    dropdown.empty();


    // Tambahkan opsi dari data categories
    values.forEach(function (value) {

        dropdown.append('<option  value="' + value.id + '">' + value.name + '</option>');
    });
}
function DDlFlag() {
    var values = [
        { id: '', name: 'Choose Selected' },
        { id: '0', name: 'Upload' },
        { id: '1', name: 'Approved' },
        { id: '2', name: 'Sent To jatis' }

    ];
    var dropdown = $('#flag');

    // Kosongkan opsi saat ini
    dropdown.empty();


    // Tambahkan opsi dari data categories
    values.forEach(function (value) {

        dropdown.append('<option  value="' + value.id + '">' + value.name + '</option>');
    });
}
function ActionUpdate() {



    var ID = $('#IdData').val();;
    var Phone = $('#cusTomerPhone').val();
    var flag = $('#flag').val();
    var CampaintName = $('#CampaintName').val();
    var status = $('#status').val();
    var Message = $('#Message').val();
    Message = Message.replace(/\\/g, '\\\\').replace(/"/g, '\\"');

    if (Phone == '') {
        swal("Phone is empty")
        return false;
    }
    if (flag == '') {
        swal("flag is empty")
        return false;
    }
    //if (status == '') {
    //    swal("status is empty")
    //    return false;
    //}
    if (Message == '') {
        swal("Message is empty")
        return false;
    }
    if (CampaintName == '') {
        swal("CampaintName is empty")
        return false;
    }



    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

                $.ajax({
                    type: "POST",
                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterComboData",
                    data: "{ID:'" + ID + "', Phone: '" + Phone + "', flag: '" + flag + "',status: '" + status + "',Message: '" + Message + "',CampaintName: '" +CampaintName+"'}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function () {

                        $("#modal-center").modal('hide');
                        window.location.href = window.location.href;
                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    },
                    complete: function () {

                    }
                });

            }
        });
}

function ActionDelete() {



    var ID = $('#IdData').val();;



    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

                $.ajax({
                    type: "POST",
                    url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
                    data: "{TrxID:'" + ID + "', TrxUserName: '', TrxAction: 'UIDESK209'}",
                    contentType: "application/json; charset=utf-8",
                    dataType: "json",
                    success: function () {


                    },
                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                        console.log(xmlHttpRequest.responseText);
                        console.log(textStatus);
                        console.log(errorThrown);
                    },
                    complete: function () {
                        $("#modal-center").modal('hide');
                        window.location.href = window.location.href;

                    }
                });

            }
        });
}
function ButtonActionSimpan(campaint,msg) {
    $("#ModalAll").modal('show');
    $("#UpdateAll").show()
    $("#DeleteAll").hide()

    var ids = $.map(myTable.rows('.selected').data(), function (item) {
        $('#CampaignName').val(item[5]);
        $('#EskalasiResponse').val(item[4]);
    });
   
}
function ActionUpdateAll() {
    var CampaignName = $("#CampaignName").val();
    var Msg = $("#EskalasiResponse").val();
        Msg = Msg.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    })
        .then((willDelete) => {
            if (willDelete) {

               
                    //return item[1]
                $.blockUI();
                IdGlb = [];

                var ids = $.map(myTable.rows('.selected').data(), function (item) {
                    IdGlb.push(item[1]); // Assuming 'id' is the property holding the ID in your data
                });


                    $.ajax({
                        type: "POST",

                        url: "WebServiceGetDataMaster.asmx/UpdateCampaint",
                        data: JSON.stringify({ ids: IdGlb, TrxUserName: CampaignName , Message: Msg}),
                        //url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
                        //data: "{TrxID: '" + item[1] + "', TrxEvent: '" + CampaignName + "', TrxUserName: '" + Msg + "', TrxAction: 'UpdateCampaint'}",
                        contentType: "application/json; charset=utf-8",
                        dataType: "json",
                        success: function (data) {
                            //var json = JSON.parse(data.d);



                        },
                        error: function (xmlHttpRequest, textStatus, errorThrown) {
                            console.log(xmlHttpRequest.responseText);
                            console.log(textStatus);
                            console.log(errorThrown);
                        },
                        complete: function () {

                            window.location.href = window.location.href;

                        }
                    })
                
            }
        });


    //$("#DeleteAll").hide()
}
function ButtonActionCancel() {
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

                        url: "WebServiceGetDataMaster.asmx/DeleteItems",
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
                
                //window.location.href = window.location.href;

            }

        });
    //alert("");
}

function Filter() {
    $("#ModalFilter").modal('show');
}
function ActionSubmitFilter() {

    getDataSms("campaintName", $('#FilterCampaignName').val());
    $("#ModalFilter").modal('hide');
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