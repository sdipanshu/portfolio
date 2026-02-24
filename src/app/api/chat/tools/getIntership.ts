import { tool } from 'ai';
import { z } from 'zod';

export const getInternship = tool({
  description:
    "Shows Dipanshu's professional experience at Barco. Use this tool when the user asks about work experience, job, career, or professional background.",
  parameters: z.preprocess((val) => val ?? {}, z.object({})),
  execute: async () => {
    return `Here's my professional experience 👇

- 💼 **Role**: Senior Software Engineer at **Barco** (July 2021 - Present)
- 🎓 **Education**: B.Tech Electrical Engineering, **IIT Delhi** (2017-2021)
- 🏗️ **Scale**: Architected backend systems supporting **2B+ events/hour**
- ⚡ **Performance**: Reduced query latency by **99.86%** through DB optimization
- 🔄 **Migration**: Led monolith → Node.js microservices migration
- 📊 **Monitoring**: Improved system availability from **96% to 99%** with Grafana/Kibana
- 🔒 **Security**: Implemented RBAC and TLS-secured VNC streaming for **50+ control rooms**
- 🏆 **Awards**: SPOT Award 2023, SW.IT Award 2022, Best Fresher 2021

📬 **Contact me** via:
- Email: dipanshu.iitd@gmail.com
- LinkedIn: [linkedin.com/in/sdipanshu](https://www.linkedin.com/in/sdipanshu/)
    `;
  },
});
