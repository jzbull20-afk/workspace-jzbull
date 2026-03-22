import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    // For demo, return the demo user
    const user = await db.user.findUnique({
      where: { email: 'demo@okume.vz' }
    });
    
    if (!user) {
      return NextResponse.json(
        { user: null },
        { status: 401 }
      );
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
    console.error('Get user error:', error);
    return NextResponse.json(
      { user: null },
      { status: 500 }
    );
  }
}
