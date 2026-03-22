import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hash } from 'bcryptjs';

export async function POST() {
  try {
    // Check if demo user exists
    let user = await db.user.findUnique({
      where: { email: 'demo@okume.vz' }
    });
    
    if (!user) {
      // Create demo user
      const hashedPassword = await hash('demo123', 10);
      
      user = await db.user.create({
        data: {
          email: 'demo@okume.vz',
          password: hashedPassword,
          name: 'Demo Usuario',
          businessName: 'Estudio Fotográfico Demo',
          businessType: 'fotografo',
          primaryColor: '#1F4E79',
        }
      });
      
      // Create demo project
      await db.project.create({
        data: {
          userId: user.id,
          name: 'Proyecto Demo',
          color: '#1F4E79',
        }
      });
    }
    
    return NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        businessName: user.businessName,
        businessType: user.businessType,
        logoUrl: user.logoUrl,
        primaryColor: user.primaryColor,
      }
    });
    
  } catch (error) {
    console.error('Demo login error:', error);
    return NextResponse.json(
      { error: 'Error al crear demo' },
      { status: 500 }
    );
  }
}
