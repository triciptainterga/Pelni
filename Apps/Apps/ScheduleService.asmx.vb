Imports System.ComponentModel
Imports System.Web.Script.Services
Imports System.Web.Services
Imports Quartz
Imports Quartz.Impl
<System.Web.Services.WebService(Namespace:="http://tempuri.org/")>
<System.Web.Services.WebServiceBinding(ConformsTo:=WsiProfiles.BasicProfile1_1)>
<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()>
<ScriptService()>
<ToolboxItem(False)>
Public Class ScheduleService
    Inherits System.Web.Services.WebService

    Private scheduler As IScheduler

    Public Sub New()
        ' Initialize your scheduler in the constructor
        Dim schedulerFactory As ISchedulerFactory = New StdSchedulerFactory()
        scheduler = schedulerFactory.GetScheduler().Result
    End Sub

    <WebMethod()>
    <ScriptMethod(UseHttpGet:=False, ResponseFormat:=ResponseFormat.Json)>
    Public Function ScheduleNewJob(message As String, cronExpression As String, SchedulerDate As String) As String
        Try
            '' Define the job and tie it to our ScheduledJob class
            Dim jobDetail As IJobDetail = JobBuilder.Create(Of ScheduledJob)() _
                .WithIdentity(message, "group1") _
                .UsingJobData("message", message) _
                .Build()

            ' Define the trigger that will fire the job
            Dim trigger As ITrigger = TriggerBuilder.Create() _
                .WithIdentity("trigger1", "group1") _
                .WithCronSchedule(cronExpression) _
                .Build()

            ' Tell Quartz to schedule the job using our trigger
            scheduler.ScheduleJob(message, trigger)

            Return $"Job scheduled successfully with message: {message} and cron expression: {cronExpression}"
        Catch ex As Exception
            ' Handle exceptions if any
            Return $"Failed to schedule job: {ex.Message}"
        End Try
    End Function

End Class
