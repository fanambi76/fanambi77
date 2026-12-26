import { SiGit, SiLinux, SiKalilinux, SiDebian, SiUbuntu, SiPython, SiGnubash, SiDocker, SiAnsible, SiTerraform, SiGrafana, SiVagrant, SiClaude, SiX, SiQemu, SiVmware } from 'react-icons/si'
import { FaShieldHalved, FaFireFlameCurved, FaNetworkWired, FaCrosshairs, FaFileShield, FaClipboardList, FaEye, FaDesktop, FaBan } from 'react-icons/fa6'

// [logo, couleur]. Sans couleur : suit la couleur d'accent du thème.
// Wazuh, Sigma, etc. n'ont pas de logo dans react-icons : icône générique.
const icons = {
  Wazuh: [FaShieldHalved, '#3595f9'],
  Sigma: [FaFileShield],
  'MITRE ATT&CK': [FaCrosshairs],
  Playbooks: [FaClipboardList],
  auditd: [FaEye],
  'Sysmon for Linux': [FaDesktop],
  Sysmon: [FaDesktop],
  'Grafana Loki': [SiGrafana, '#f46800'],
  Loki: [SiGrafana, '#f46800'],
  Grafana: [SiGrafana, '#f46800'],
  Promtail: [SiGrafana, '#f46800'],
  Linux: [SiLinux],
  Debian: [SiDebian, '#d70a53'],
  'Kali Linux': [SiKalilinux, '#557c94'],
  Ubuntu: [SiUbuntu, '#e95420'],
  DHCP: [FaNetworkWired],
  VLAN: [FaNetworkWired],
  VLSM: [FaNetworkWired],
  UFW: [FaFireFlameCurved],
  Fail2Ban: [FaBan],
  Python: [SiPython, '#3776ab'],
  Bash: [SiGnubash, '#4eaa25'],
  Docker: [SiDocker, '#2496ed'],
  'QEMU/KVM': [SiQemu, '#ff6600'],
  VMware: [SiVmware],
  GNS3: [FaNetworkWired],
  Routage: [FaNetworkWired],
  ACL: [FaBan],
  Ansible: [SiAnsible],
  Terraform: [SiTerraform, '#844fba'],
  Vagrant: [SiVagrant, '#1868f2'],
  Git: [SiGit, '#f05032'],
  Kali: [SiKalilinux, '#557c94'],
  Claude: [SiClaude, '#d97757'],
  Grok: [SiX],
}

export function ToolIcon({ name }) {
  const [Icon, color] = icons[name] || []
  return Icon ? <Icon aria-hidden className={`shrink-0 text-lg ${color ? '' : 'text-accent'}`} style={color && { color }} /> : null
}
