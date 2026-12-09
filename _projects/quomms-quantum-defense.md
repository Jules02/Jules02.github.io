---
layout: page
title: Quantum Defense Hackathon
subtitle: Team Quomms · French Air and Space Force challenge
award:
  label: Finalist
  tier: finalist
description: Sizing post-quantum key exchange for narrow military links
importance: 1
category: competitions
github: https://github.com/VascoPires04/adoptai-quomms
---

**December 2026 · [AID & Adopt AI Quantum Defense Hackathon](https://hackathons-artefactadoptai.agorize.com/en/challenges/hackathon-quantique-defense), Grand Palais, Paris · French Air and Space Force challenge**

[Pitch slides (PDF)]({{ '/assets/pdf/quomms_slides.pdf' | relative_url }})

Picture a Rafale F5, the next generation of France's fighter jet, flying into contested airspace with a drone wingman
alongside it. During the mission, the two have to agree on cryptographic keys over a narrow, constrained link. Post-quantum
cryptography offers many schemes for this, each with its own costs: how can armed forces make an informed choice?

We compared several hybrid key-exchange approaches and studied the lattice attacks against them. We then built and
simulated quantum-assisted versions of these attacks, using Grover's search as a subroutine, and estimated the hardware
they would need with Alice & Bob's resource estimator.

Our toy attack fits on the machine Alice & Bob plan to release around 2030. A full-size attack on today's post-quantum
standard, however, would need 27 times their largest planned machine. The more pressing issue is what post-quantum
security costs today: its keys and ciphertexts are large, and they take time to send. On a narrow 2.4 kbps link, an ML-KEM
handshake takes 17.6 seconds; on a wide link, the same handshake takes barely any extra time. The choice must therefore be
made link by link.

That is what Quomms is for. On our living platform, users pick a link and compare the cost and security of each handshake,
with every assumption visible.

<figure>
  <video src="{{ '/assets/video/quomms/platform-demo.mp4' | relative_url }}" poster="{{ '/assets/video/quomms/platform-demo-poster.jpg' | relative_url }}" class="img-fluid rounded z-depth-1" autoplay loop muted playsinline controls></video>
  <figcaption class="caption">A tour of the platform: the protocol calculator, and the lab's attack and resource estimates.</figcaption>
</figure>
