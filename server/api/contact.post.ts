export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // Validate required fields
  const requiredFields = ['nombres', 'empresa', 'telefono', 'email']
  const missingFields = requiredFields.filter(field => !body[field])
  
  if (missingFields.length > 0) {
    throw createError({
      statusCode: 400,
      statusMessage: `Missing required fields: ${missingFields.join(', ')}`
    })
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(body.email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email format'
    })
  }

  // Here you would typically send an email or save to database
  // For now, we'll just simulate a successful response
  console.log('Contact form submission:', {
    nombres: body.nombres,
    empresa: body.empresa,
    telefono: body.telefono,
    email: body.email,
    mensaje: body.mensaje || '',
    timestamp: new Date().toISOString()
  })

  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 1000))

  return {
    success: true,
    message: 'Formulario enviado correctamente'
  }
})