import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CreateReportDto } from './dtos/create-report.dto';
import { ReportsService } from './reports.service';
import { AuthGuard } from 'src/guards/auth.guard';
import { CurrentUser } from 'src/users/decorators/current-user.decorator';
import { User } from 'src/users/user.entity';
import { Serialize } from 'src/Interceptors/serialize.interceptor';
import { ReportDto } from './dtos/report.dto';
import { ApproveReportDto } from './dtos/approve-report.dto';
import { AdminGuard } from 'src/guards/admin.guard';
import { GetEstimateDto } from './dtos/get-estimate.dto';
import { RolesGuard } from 'src/guards/roles.guard';
import { Roles } from 'src/users/decorators/roles.decorator';
import { Role } from 'src/users/enums/role.enum';

@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService){}

  @Get()
  createEstimate(@Query() query: GetEstimateDto){
    return this.reportsService.createEstimate(query)
  }

  @Post()
  @UseGuards(AuthGuard)
  @Serialize(ReportDto)
  createReport(@Body() body:CreateReportDto, @CurrentUser() user:User){
    return this.reportsService.create(body, user)
  }

  @Patch('/:id')
  @UseGuards(AuthGuard,RolesGuard)
  @Roles(Role.Admin)
  approveReport(@Param('id') id:string, @Body() body: ApproveReportDto){
    return this.reportsService.changeApproval(id, body.approved)
  }
}

