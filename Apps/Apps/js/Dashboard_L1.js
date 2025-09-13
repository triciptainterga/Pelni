$(document).ready(function () {
    "use strict";
    WSActionGetSummary($("#dataAgentName").val(), $("#dataStartDate").val(), $("#dataEndDate").val());
    WSActionGetSummaryCategory($("#dataAgentName").val(), $("#dataStartDate").val(), $("#dataEndDate").val());
    ////chartWeekly($("#dataAgentName").val(), $("#dataStartDate").val(), $("#dataEndDate").val());
    ////chartWeekly($("#dataAgentName").val(), $("#dataStartDate").val(), $("#dataEndDate").val());
    getWS_MasterAgent($("#hd_leveluser").val(), $("#hd_sessionLogin").val(), $("#hd_Unitkerja").val(), $("#hd_Org").val());
    //WSActionGetTop3Agent("Call", $("#dataStartDate").val(), $("#dataEndDate").val(), "top3Call");
    ////WSActionGetTop3Agent2("Email", $("#dataStartDate").val(), $("#dataEndDate").val(), "top3Email");
    ////WSActionGetTop3Agent3("Whatsapp", $("#dataStartDate").val(), $("#dataEndDate").val(), "top3Whatsapp");
    //WSActionGetDataTopProductivity("Call", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowCallProductivity");
    //WSActionGetDataTopProductivity2("Email", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowEmailProductivity");
    //WSActionGetDataTopProductivity3("Whatsapp", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowWAProductivity");

    //WSActionGetDataTopProductivityTopic("Call", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowCallProductivityTopic");
    //WSActionGetDataTopProductivityTopic("Email", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowEmailProductivityTopic");
    //WSActionGetDataTopProductivityTopic("Whatsapp", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowWAProductivityTopic");

    //WSActionGetDataTopProductivityTopicEscalation("Call", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowCallProductivityTopicEscalation");
    //WSActionGetDataTopProductivityTopicEscalation2("Email", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowEmailProductivityTopicEscalation");
    //WSActionGetDataTopProductivityTopicEscalation3("Whatsapp", $("#dataStartDate").val(), $("#dataEndDate").val(), "dataRowWAProductivityTopicEscalation");
});

async function getWS_MasterAgent(LevelUser, Username, Unituser, Org) {
    //#RestuUIDESK 2020-12-28 - Check Value
    console.log("Session : " + LevelUser + "- " + Username + "- " + Unituser + "- " + Org + "")
    //End
    var cmbData = $('#dataAgentName');
    var jsonText = JSON.stringify({ LevelUser: LevelUser, Username: Username, Unituser: Unituser, Org: Org });
    $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataAgent",
        data: jsonText,
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, result = "";

            result += '<option value="All">All</option>';
            for (i = 0; i < json.length; i++) {

                //alert();
                //alert();
                //alert(json[i].UserCreate);
                result += '<option value="' + json[i].Username + '">' + json[i].Username + '</option>';


            }
            cmbData.append(result);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

async function clickResult() {

    $.blockUI();
    console.log($("#dataAgentName").val() + "-" + $("#dataStartDate").val().replace('T', ' ') + "-" + $("#dataEndDate").val().replace('T', ' '))
    await WSActionGetSummary($("#dataAgentName").val(), $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '));
    await WSActionGetSummaryCategory($("#dataAgentName").val(), $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '));
    //await chartWeekly($("#dataAgentName").val(), $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '));

    await WSActionGetTop3Agent("Call", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "top3Call");
    await WSActionGetTop3Agent3("Whatsapp", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "top3Whatsapp");

    await WSActionGetDataTopProductivity("Call", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowCallProductivity");
    await WSActionGetDataTopProductivity2("Email", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowEmailProductivity");
    await WSActionGetDataTopProductivity3("Whatsapp", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowWAProductivity");
    await WSActionGetDataTopProductivity4("Instagram", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowIGProductivity");

    await WSActionGetDataTopProductivityTopic("Call", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowCallProductivityTopic");
    await WSActionGetDataTopProductivityTopic("Email", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowEmailProductivityTopic");
    await WSActionGetDataTopProductivityTopic("Whatsapp", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowWAProductivityTopic");
    await WSActionGetDataTopProductivityTopic("Instagram", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowIGProductivityTopic");

    //await WSActionGetDataTopProductivityTopicEscalation("Call", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowCallProductivityTopicEscalation");
    //await WSActionGetDataTopProductivityTopicEscalation2("Email", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowEmailProductivityTopicEscalation");
    //await WSActionGetDataTopProductivityTopicEscalation3("Whatsapp", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "dataRowWAProductivityTopicEscalation");
    await WSActionGetTop3Agent2("Email", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "top3Email");
    $.unblockUI();
}

async function chartWeekly(agentname, startdate, enddate) {
    var j = { keterangan1: "1", keterangan2: "2", keterangan3: "3", keterangan4: "4" };
    console.log("Sample array");
    console.log(Object.values(j));
    var stackedChart = echarts.init(document.getElementById('stacked-bar'));

    var dataLabel = [];
    var dataLegend = [];
    var dataSeries = [];
    await $.ajax({
        type: "POST",
        url: "http://omni.uidesk.id/waiframe/api/da_weekly",
        // url: "api/da_weekly",
        data: JSON.stringify({
            AgentName: agentname,
            StartDate: startdate,
            EndDate: enddate
        }),
        // data: "{AgentName: '" + agentname + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: async function (result) {
            dataLabel = result.label;
            result.data.forEach(nilai => {
                dataLegend.push(nilai.name);
                dataSeries.push({
                    name: nilai.name,
                    type: 'bar',
                    stack: 'Total',
                    itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                    data: nilai.data
                });
            });
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    });

    console.log(dataLegend)
    console.log(dataSeries)
    // specify chart configuration item and data
    var option = {
        // Setup grid
        grid: {
            x: 40,
            x2: 40,
            y: 45,
            y2: 25
        },

        // Add tooltip
        tooltip: {
            trigger: 'axis',
            axisPointer: {            // Axis indicator axis trigger effective
                type: 'shadow'        // The default is a straight line, optionally: 'line' | 'shadow'
            }
        },

        // Add legend
        legend: {
            data: dataLegend
        },

        // Add custom colors
        color: ['#689f38', '#38649f', '#389f99', '#ff8f00', '#ee1044', '#ffdc99'],

        // Horizontal axis
        xAxis: [{
            type: 'value',
        }],

        // Vertical axis
        yAxis: [{
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        }],

        // Add series
        series: dataSeries
    };
    // use configuration item and data specified to show chart
    stackedChart.setOption(option);
    /*var j = { 0: "1", 1: "2", 2: "3", 3: "4" };
    console.log(Object.values(j));
    var stackedChart = echarts.init(document.getElementById('stacked-bar'));
    $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataLegendChart",
        data: "{AgentName: '" + agentname + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            console.log(json[0].Keterangan);
            console.log("Test Array");
            console.log(Object.values(json));
            //console.log(json[0].Keterangan);

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
    // specify chart configuration item and data
    var dataLegend = ['Facebookaaa', 'Instagram', 'Twitter', 'Whatsapp', 'Email', 'Call'];
    var option = {
        // Setup grid
        grid: {
            x: 40,
            x2: 40,
            y: 45,
            y2: 25
        },

        // Add tooltip
        tooltip: {
            trigger: 'axis',
            axisPointer: {            // Axis indicator axis trigger effective
                type: 'shadow'        // The default is a straight line, optionally: 'line' | 'shadow'
            }
        },

        // Add legend
        legend: {
            data: dataLegend
        },

        // Add custom colors
        color: ['#689f38', '#38649f', '#389f99', '#ff8f00', '#ee1044', '#ffdc99'],

        // Horizontal axis
        xAxis: [{
            type: 'value',
        }],

        // Vertical axis
        yAxis: [{
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        }],

        // Add series
        series: [
            {
                name: 'Facebookaaa',
                type: 'bar',
                stack: 'Total',
                itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                data: [10, 7, 10, 9, 19, 32, 21]
            },
            {
                name: 'Instagram',
                type: 'bar',
                stack: 'Total',
                itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                data: [4, 9, 3, 20, 54, 11, 12]
            },
            {
                name: 'Twitter',
                type: 'bar',
                stack: 'Total',
                itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                data: [16, 17, 20, 29, 41, 10, 15]
            },
            {
                name: 'Whatsapp',
                type: 'bar',
                stack: 'Total',
                itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                data: [8, 7, 5, 6, 2, 1, 2]
            },
            {
                name: 'Email',
                type: 'bar',
                stack: 'Total',
                itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                data: [11, 12, 13, 14, 15, 16, 17]
            }
            ,
            {
                name: 'Call',
                type: 'bar',
                stack: 'Total',
                itemStyle: { normal: { label: { show: true, position: 'insideRight' } } },
                data: [1, 2, 3, 4, 5, 6, 7]
            }
        ]
    };
    // use configuration item and data specified to show chart
    stackedChart.setOption(option);*/

}

async function WSActionGetSummary(agentname, startdate, enddate) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataListSummary",
        data: "{AgentName: '" + agentname + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            console.log(json[0].Keterangan);
            if (json[0].Keterangan == "False") {
                $("#spanTotTickets").text("0");
                $("#spanTicketsProcessed").text("0");
                $("#spanTicketsClosed").text("0");
                $("#spanTotalClosedByAgent").text("0");
                $("#spanAvgResolvedDays").text("0");
                $("#spanResolvedWithSLA").text("0");
                $("#spanTicketsOpen").text("0");
                $("#spanCallReceived").text("0");
                $("#spanCallReceivedCreateTicket").text("0");
                $("#spanWAReceivedCreateTicket").text("0");
                $("#spanWAReceived").text("0");
                $("#spanEmailReceived").text("0");
                $("#spanEmailReceivedCreateTicket").text("0");
            } else {
                for (i = 0; i < json.length; i++) {
                    console.log("adadad");
                    if (json[i].Keterangan == "TotalTickets") {
                        $("#spanTotTickets").text(json[i].Nilai);
                    }
                    if (json[i].Keterangan == "TotalCallReceived") {
                        $("#spanCallReceived").html("<a href='5_Report_Activity.aspx?line=call&agent=" + agentname + "&ds=" + startdate + "&de=" + enddate + "'>" + json[i].Nilai + "</a>");
                    }
                    if (json[i].Keterangan == "TotalCallReceivedCreateTicket") {
                        $("#spanCallReceivedCreateTicket").text(json[i].Nilai);
                    }

                    if (json[i].Keterangan == "TotalEmailReceived") {
                        $("#spanEmailReceived").html("<a href='5_Report_Activity.aspx?line=Email&agent=" + agentname + "&ds=" + startdate + "&de=" + enddate + "'>" + json[i].Nilai + "</a>");
                    }
                    if (json[i].Keterangan == "TotalEmailReceivedCreateTicket") {
                        $("#spanEmailReceivedCreateTicket").text(json[i].Nilai);
                    }

                    if (json[i].Keterangan == "TotalWAReceived") {
                        $("#spanWAReceived").html("<a href='5_Report_Activity.aspx?line=Whatsapp&agent=" + agentname + "&ds=" + startdate + "&de=" + enddate + "'>" + json[i].Nilai + "</a>");
                    }
                    if (json[i].Keterangan == "TotalWAReceivedCreateTicket") {
                        $("#spanWAReceivedCreateTicket").text(json[i].Nilai);
                    }

                    if (json[i].Keterangan == "TotalOpenTickets") {
                        $("#spanTicketsOpen").text(json[i].Nilai);
                    }
                    else if (json[i].Keterangan == "TotalTicketsProcessed") {
                        $("#spanTicketsProcessed").text(json[i].Nilai);
                    }
                    else if (json[i].Keterangan == "TotalClosedTickets") {
                        $("#spanTicketsClosed").text(json[i].Nilai);
                    }
                    else if (json[i].Keterangan == "TotalClosedByAgent") {
                        $("#spanTotalClosedByAgent").text(json[i].Nilai + " %");
                    }
                    else if (json[i].Keterangan == "AvgResolvedDays") {
                        $("#spanAvgResolvedDays").text(json[i].Nilai);
                    }
                    else if (json[i].Keterangan == "SatisfactionScore") {
                        //$("#spanSatisfactionScore").text(json[i].Nilai + " %");
                    }
                    else if (json[i].Keterangan == "ResolvedWithSLA") {
                        $("#spanResolvedWithSLA").text(json[i].Nilai + " %");
                    }
                }

            }
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

async function WSActionGetSummaryCategory(agentname, startdate, enddate) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataListSummaryCategory",
        data: "{AgentName: '" + agentname + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#isiBoxCategory").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/

                isiKotak += '<div class="col-12 col-lg-3"> ' +
                    '<div class="box-body br-1 border-light"> ' +
                    '<div class="flexbox mb-1"> ' +
                    '<span class="lbl24"> ' +
                    '<!--<img width="52" src="../images/icon/' + json[i].Keterangan + '.png"/><br>--> ' +
                    json[i].Keterangan +
                    '</span> ' +
                    '<span class="text-primary font-size-40" id="spanComplaint"><a href="5_Report_Activity.aspx?line=allchannel&agent=' + agentname + '|' + json[i].CategoryID + '&ds=' + startdate + '&de=' + enddate + '">' + json[i].Nilai + '</a></span> ' +
                    '</div> ' +
                    '<div class="progress progress-xxs mt-10 mb-0"> ' +
                    '<div class="progress-bar" role="progressbar" style="width: 100%; height: 4px;" aria-valuenow="35" aria-valuemin="0" aria-valuemax="100"></div> ' +
                    '</div> ' +
                    '</div> ' +
                    '</div>';

            }
            $("#isiBoxCategory").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}


//TOP 3 Agent
async function WSActionGetTop3Agent(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)

    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTop3Agent",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#top3Call").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/

                isiKotak += '<div class="col-4 text-center"> ' +
                    '<img src="../Images/agent/' + json[i].UserID + '.png" width="64" alt="" > ' +
                    '<h4 class="font-size-17 mt-5 bold">' + json[i].UserID + '</h4> ' +
                    '<button class="btn btn-light btn-sm">' + json[i].JumlahTicket + '</button> ' +
                    '</div >';

            }
            $("#top3Call").append(isiKotak);
            //WSActionGetTop3Agent2("Email", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "top3Email");


        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

async function WSActionGetTop3Agent2(channel, startdate, enddate, targetDiv) {



    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        //url: "asmx/Dashboard_L1.asmx/GetDataTop3Agent",
        url: "WebServiceGetDataMaster.asmx/UIDESK_TrmMasterCombo",
        data: "{TrxID:'" + startdate + "', TrxUserName: '" + enddate + "', TrxAction: 'UIDESK134'}",
        //data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak2 = "";
            $("#top3Email").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/

                isiKotak2 += '<div class="col-4 text-center"> ' +
                    '<img src="../Images/agent/' + json[i].UserAgent + '.png" width="64" alt="" > ' +
                    '<h4 class="font-size-17 mt-5 bold">' + json[i].UserAgent + '</h4> ' +
                    '<button class="btn btn-light btn-sm">' + json[i].CreateTicket + '</button> ' +
                    '</div >';

            }
            $("#top3Email").append(isiKotak2);
            // WSActionGetTop3Agent3("Whatsapp", $("#dataStartDate").val().replace('T', ' '), $("#dataEndDate").val().replace('T', ' '), "top3Whatsapp");
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

async function WSActionGetTop3Agent3(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTop3Agent",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak3 = "";
            $("#top3Whatsapp").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/

                isiKotak3 += '<div class="col-4 text-center"> ' +
                    '<img src="../Images/agent/' + json[i].UserID + '.png" width="64" alt="" > ' +
                    '<h4 class="font-size-17 mt-5 bold">' + json[i].UserID + '</h4> ' +
                    '<button class="btn btn-light btn-sm">' + json[i].JumlahTicket + '</button> ' +
                    '</div >';

            }
            $("#top3Whatsapp").append(isiKotak3);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

//Agent Productivity
async function WSActionGetDataTopProductivity(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivity",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowCallProductivity").empty();
            for (i = 0; i < json.length; i++) {

                isiKotak += '<div class="col-sm-3">' +
                    '<div class="description-block">' +
                    '<h5 class="description-header"><span id="callOpen">' + json[i].JumlahTicket + '</span></h5>' +
                    '<span class="description-text">' + json[i].UserID + '</span>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowCallProductivity").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
async function WSActionGetDataTopProductivity2(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivity",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowEmailProductivity").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/
                isiKotak += '<div class="col-sm-3">' +
                    '<div class="description-block">' +
                    '<h5 class="description-header"><span id="callOpen">' + json[i].JumlahTicket + '</span></h5>' +
                    '<span class="description-text">' + json[i].UserID + '</span>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowEmailProductivity").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}


async function WSActionGetDataTopProductivity3(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivity",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowWAProductivity").empty();
            for (i = 0; i < json.length; i++) {

                isiKotak += '<div class="col-sm-3">' +
                    '<div class="description-block">' +
                    '<h5 class="description-header"><span id="callOpen">' + json[i].JumlahTicket + '</span></h5>' +
                    '<span class="description-text">' + json[i].UserID + '</span>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowWAProductivity").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
async function WSActionGetDataTopProductivity4(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivity",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowIGProductivity").empty();
            for (i = 0; i < json.length; i++) {

                isiKotak += '<div class="col-sm-3">' +
                    '<div class="description-block">' +
                    '<h5 class="description-header"><span id="callOpen">' + json[i].JumlahTicket + '</span></h5>' +
                    '<span class="description-text">' + json[i].UserID + '</span>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowIGProductivity").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
//Agent Productivity Escalation



async function WSActionGetDataTopProductivityTopic(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivityTopic",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#" + targetDiv).empty();
            for (i = 0; i < json.length; i++) {
                

                isiKotak += '<div class="media media-single">' +
                    '<div class="media-body">' +
                    '<h4><a href="#">' + json[i].UserID + '</a></h4>' +
                    '</div>' +
                    '<div class="media-right">' +
                    '<a class="btn btn-block btn-primary btn-sm" href="#"> <span class="lbl20">' + json[i].JumlahTicket + '<span></a>' +
                    '</div>' +
                    '</div>';
            }
            $("#" + targetDiv).append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

//Agent Productivity Escalation

//Agent Productivity Escalation
async function WSActionGetDataTopProductivityTopicEscalation(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivityEscalation",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowCallProductivityTopicEscalation").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/
                isiKotak += '<div class="media media-single">' +
                    '<div class="media-body">' +
                    '<h4><a href="#">' + json[i].UserID + '</a></h4>' +
                    '</div>' +
                    '<div class="media-right">' +
                    '<a class="btn btn-block btn-primary btn-sm" href="#"> <span class="lbl20">' + json[i].JumlahTicket + '<span></a>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowCallProductivityTopicEscalation").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
async function WSActionGetDataTopProductivityTopicEscalation2(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivityEscalation",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowEmailProductivityTopicEscalation").empty();
            for (i = 0; i < json.length; i++) {
                /*if (json[i].Keterangan == "Complaint") {
                    $("#spanComplaint").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Information") {
                    $("#spanInformation").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Request") {
                    $("#spanRequest").text(json[i].Nilai);
                }
                if (json[i].Keterangan == "Inquiry") {
                    $("#spanInquiry").text(json[i].Nilai);
                }*/
                isiKotak += '<div class="media media-single">' +
                    '<div class="media-body">' +
                    '<h4><a href="#">' + json[i].UserID + '</a></h4>' +
                    '</div>' +
                    '<div class="media-right">' +
                    '<a class="btn btn-block btn-primary btn-sm" href="#"> <span class="lbl20">' + json[i].JumlahTicket + '<span></a>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowEmailProductivityTopicEscalation").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
async function WSActionGetDataTopProductivityTopicEscalation3(channel, startdate, enddate, targetDiv) {

    //alert(ValUserID)
    await $.ajax({
        type: "POST",
        url: "asmx/Dashboard_L1.asmx/GetDataTopProductivityEscalation",
        data: "{ChannelNya: '" + channel + "',StartDate: '" + startdate + "',EndDate: '" + enddate + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i = 0;
            // messageDiv.empty();
            console.log(json);
            if (json.length == 0) {
                console.log("False");
                $("#spanComplaint").text("0");
                $("#spanInformation").text("0");
                $("#spanRequest").text("0");
                $("#spanInquiry").text("0");
            }
            var isiKotak = "";
            $("#dataRowWAProductivityTopicEscalation").empty();
            for (i = 0; i < json.length; i++) {

                isiKotak += '<div class="media media-single">' +
                    '<div class="media-body">' +
                    '<h4><a href="#">' + json[i].UserID + '</a></h4>' +
                    '</div>' +
                    '<div class="media-right">' +
                    '<a class="btn btn-block btn-primary btn-sm" href="#"> <span class="lbl20">' + json[i].JumlahTicket + '<span></a>' +
                    '</div>' +
                    '</div>';

            }
            $("#dataRowWAProductivityTopicEscalation").append(isiKotak);
        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

//Agent Productivity Escalation
