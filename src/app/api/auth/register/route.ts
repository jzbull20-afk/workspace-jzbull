import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hash } from 'bcryptjs';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, name, businessName, businessType } = body;
    
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contraseña son requeridos' },
        { status: 400 }
      );
    }
    
    const existingUser = await db.user.findUnique({ where: { email } });
    
    if (existingUser) {
      return NextResponse.json(
        { error: 'El email ya está registrado' },
        { status: 400 }
      );
    }
    
    const hashedPassword = await hash(password, 10);
    
    const user = await db.user.create({
      data: {
        email,
        password: hashedPassword,
        name: name || null,
        businessName: businessName || null,
        businessType: businessType || 'fotografo',
        primaryColor: '#1F4E79',
      }
    });
    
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
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Error al crear cuenta' }, { status: 500 });
  }
}
