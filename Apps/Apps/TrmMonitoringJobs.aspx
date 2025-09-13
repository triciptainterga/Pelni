<%@ Page Title="" Language="vb" AutoEventWireup="false" MasterPageFile="~/apps/Uidesk.Master" CodeBehind="TrmMonitoringJobs.aspx.vb" Inherits="ICC.TrmMonitoringJobs" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <script src="js/jquery-1.9.1.min.js"></script>
    <script src="js/sweetalert.min.js"></script>
    <script src="js/TrmMonitoringJobs.js"></script>

   

   
</asp:Content>
<asp:Content ID="Content2" ContentPlaceHolderID="ContentPlaceHolder1" runat="server">
    <div class="row">
        <div class="col-12">
            <div class="box">
                <div class="box-header with-border">
                    <h4 class="box-title">Monitoring Jobs Scheduler</h4>
                </div>
                <div class="box-body">
                   
                    <div class="row">
                        <div class="col-md-12">
                            <div class="table-responsive">
                                <table id="TaskboardTicket" class="table mt-0 table-hover no-wrap table-borderless" data-page-size="10">
                                    <thead>
                                        <tr>
                                            
                                            <th>ID</th>
                                            <th>Jobs Key</th>
                                            <th>Cron job</th>
                                            <th>Status</th>
                                            <th>Date Create</th>
                                            <th>Date Schedule</th>
                                            <th>Time Execute</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                </table>
                              
                            </div>
                        </div>
                    </div>
                </div>
               
            </div>
        </div>
    </div>
   
</asp:Content>
