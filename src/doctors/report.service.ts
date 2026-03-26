import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportService {
  constructor(private readonly prisma: PrismaService) {}

  async add(payload: { patientId: string; senderId: string; text?: string; imageUrl?: string; replyToId?: string }) {
    if (!payload.text && !payload.imageUrl) throw new BadRequestException('text or imageUrl required');
    const saved = await (this.prisma as any).doctorReport.create({
      data: {
        patientId: payload.patientId,
        senderId: payload.senderId,
        text: payload.text,
        imageUrl: payload.imageUrl,
        replyToId: payload.replyToId,
      },
    });
    return saved;
  }

  async list(patientId: string) {
    const list = await (this.prisma as any).doctorReport.findMany({
      where: { patientId },
      orderBy: { createdAt: 'asc' },
    });
    return list;
  }

  async update(id: string, payload: { text?: string; imageUrl?: string }) {
    const saved = await (this.prisma as any).doctorReport.update({
      where: { id },
      data: {
        text: payload.text,
        imageUrl: payload.imageUrl,
      },
    }).catch(() => null);
    if (!saved) throw new BadRequestException('Report not found');
    return saved;
  }

  async remove(id: string) {
    const res = await (this.prisma as any).doctorReport.delete({ where: { id } }).catch(() => null);
    if (!res) throw new BadRequestException('Report not found');
    return { id };
  }
}
